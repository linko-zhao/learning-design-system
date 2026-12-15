import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const dir=resolve('docs/audit/issue-27-round2'), file=resolve(dir,'metrics-after.json'), data=JSON.parse(await readFile(file));
const extension=resolve('tests/zoom-extension');
const context=await chromium.launchPersistentContext('',{channel:'chromium',viewport:null,offline:true,args:['--window-size=640,760',`--disable-extensions-except=${extension}`,`--load-extension=${extension}`]});
const worker=context.serviceWorkers()[0]??await context.waitForEvent('serviceworker'), page=context.pages()[0];
const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!/^(file|data):/.test(r.url()))requests.push(r.url())});
const zoom=async level=>worker.evaluate(async level=>{const [tab]=await chrome.tabs.query({});await chrome.tabs.setZoom(tab.id,level);return chrome.tabs.getZoom(tab.id)},level);
const screen=()=>page.evaluate(()=>({innerWidth,devicePixelRatio,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth}));
data.nativeZoom={};
for(const slug of ['infrastructure','agent-runtime']) {
 const url=pathToFileURL(resolve(`showcase/${slug}.html`)).href+'#experiment';await page.goto(url);assert.equal(await zoom(1),1);const before=await screen();assert.equal(await zoom(2),2);await page.waitForFunction(b=>Math.abs(innerWidth*2-b.innerWidth)<=2&&devicePixelRatio===b.devicePixelRatio*2,before);await page.waitForTimeout(500);
 const result={before,after:await screen(),zoom:2};data.nativeZoom[slug]=result;
 result.fragment=await page.evaluate(()=>({hash:location.hash,current:document.querySelector('.lds-toc [aria-current]')?.getAttribute('href'),top:document.querySelector('#experiment').getBoundingClientRect().top,margin:getComputedStyle(document.querySelector('#experiment')).scrollMarginBlockStart}));
 result.figureHeader=await page.locator('#mechanism .lds-figure-header').evaluate(h=>{let a=h.querySelector('h3').getBoundingClientRect(),b=h.querySelector('button').getBoundingClientRect();return {title:{left:a.left,right:a.right,top:a.top,bottom:a.bottom},button:{left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height},overlap:a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top}});
 const button=page.locator('#mechanism .lds-figure-open').first();await button.focus();const beforeFigure=await page.evaluate(()=>({scrollY,focused:document.activeElement?.className}));await page.keyboard.press('Enter');await page.locator('dialog[open]').waitFor();const opened=await page.evaluate(()=>({focused:document.activeElement?.outerHTML.slice(0,160)}));await page.keyboard.press('Escape');await page.locator('dialog[open]').waitFor({state:'hidden'});const closed=await page.evaluate(()=>({scrollY,focused:document.activeElement?.className}));result.figure={before:beforeFigure,opened,closed};
 await page.screenshot({path:resolve(dir,`after-native-zoom-${slug}.png`)});
}
data.nativeZoom.errors=errors;data.nativeZoom.network=requests;await context.close();await writeFile(file,JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify(data.nativeZoom,null,2));
