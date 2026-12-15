import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const out=resolve('docs/audit/issue-27-round2'), file=resolve(out,'metrics-after.json');
const d=JSON.parse(await readFile(file,'utf8')), browser=await chromium.launch();
d.checks={};
for(const name of ['after','agent','index']) {
 const rows=[]; d.checks[name]={boundaries:rows};
 for(const width of [320,600,601,767,768,1199,1200,1201]) {
  const p=await browser.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'});
  await p.goto(pathToFileURL(d.pages[name]).href); await p.evaluate(()=>document.fonts.ready);
  rows.push(await p.evaluate(()=>{const toc=document.querySelector('.lds-toc'),r=toc?.getBoundingClientRect();return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,toc:r&&{x:r.x,y:r.y,width:r.width,position:getComputedStyle(toc).position},header:document.querySelector('header')?.getBoundingClientRect().height}}));
  await p.close();
 }
 const p=await browser.newPage({viewport:{width:390,height:844},offline:true,reducedMotion:'reduce'});await p.goto(pathToFileURL(d.pages[name]).href);
 await p.evaluate(()=>document.documentElement.style.fontSize='200%');
 d.checks[name].root200=await p.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,root:getComputedStyle(document.documentElement).fontSize}));
 if(name!=='index'){
  const button=p.locator('.lds-figure-open').first(); await button.focus(); const before=await p.evaluate(()=>({y:scrollY,focus:document.activeElement?.outerHTML.slice(0,200)})); await p.keyboard.press('Enter');
  await p.locator('dialog[open]').waitFor({state:'visible'});const opened=await p.evaluate(()=>({dialog:!!document.querySelector('dialog[open], [role=dialog][aria-modal=true]'),focus:document.activeElement?.outerHTML.slice(0,200)})); await p.keyboard.press('Escape');await p.locator('dialog[open]').waitFor({state:'hidden'});
  const closed=await p.evaluate(()=>({dialog:!!document.querySelector('dialog[open], [role=dialog][aria-modal=true]'),focus:document.activeElement?.outerHTML.slice(0,200),y:scrollY}));
  d.checks[name].figure={before,opened,closed};
  const alt=p.locator('.lds-figure-alternative summary').first();await alt.focus();await p.keyboard.press('Enter');d.checks[name].alternativeOpen=await alt.locator('..').evaluate(e=>e.open);
  const source=p.locator('#handout details.lds-source summary').first();await source.focus();await p.keyboard.press('Enter');d.checks[name].sourceOpen=await source.locator('..').evaluate(e=>e.open);
  const toc=p.locator('.lds-toc'); if(!await toc.evaluate(e=>e.open)) await toc.locator('summary').click();const anchor=toc.locator('a[href="#mechanism"]');await anchor.focus();await p.keyboard.press('Enter');d.checks[name].anchor=await p.evaluate(()=>({hash:location.hash,current:document.querySelector('.lds-toc [aria-current]')?.getAttribute('href'),targetTop:document.querySelector('#mechanism').getBoundingClientRect().top}));
  const next=p.locator('[data-workbench-next]').first(),reset=p.locator('[data-workbench-reset]').first(),step=p.locator('[data-workbench-step]').first();const initial=await step.innerText();await next.click();const advanced=await step.innerText();await reset.click();d.checks[name].workbench={initial,advanced,reset:await step.innerText()};
  d.checks[name].figureHeader=await p.evaluate(()=>{const title=document.querySelector('.lds-figure-header h3, .lds-figure-header [id]'),button=document.querySelector('.lds-figure-open');if(!title||!button)return null;const a=title.getBoundingClientRect(),b=button.getBoundingClientRect();return {title:{left:a.left,right:a.right,top:a.top,bottom:a.bottom},button:{left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height},overlap:a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top}});
 }
 await p.close();
}
await browser.close();await writeFile(file,JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify(d.checks,null,2));
