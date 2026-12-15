import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const out=resolve('docs/audit/issue-27-round2'), path=resolve(out,'metrics-before.json');
const data=JSON.parse(await readFile(path,'utf8'));
const browser=await chromium.launch({headless:true});
for(const [viewport,entry] of Object.entries(data.viewports)) for(const name of ['preview','before']) {
 const [width,height]=viewport.split('x').map(Number), page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
 await page.goto(pathToFileURL(data.pages[name]).href); await page.evaluate(()=>document.fonts.ready);
 const toc=page.locator('.lds-toc'); if(!await toc.evaluate(e=>e.open)) await toc.locator('summary').click();
 await toc.evaluate(e=>scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-100))); await page.waitForTimeout(150);
 const loc=page.locator('.lds-toc a[href="#mechanism"]');
 const state=await page.evaluate(()=>{const r=document.querySelector('.lds-toc').getBoundingClientRect();return {scrollY,targetTop:r.top,targetLeft:r.left};});
 const filename=`${name}-${viewport}-toc.png`;await page.screenshot({path:resolve(out,filename)});entry[name].screenshots.toc={file:filename,...state};
 await loc.hover(); entry[name].hover=await loc.evaluate(el=>{const s=getComputedStyle(el);return {color:s.color,backgroundColor:s.backgroundColor,borderLeftColor:s.borderLeftColor,borderLeftWidth:s.borderLeftWidth,fontWeight:s.fontWeight};});
 const hoverFilename=`${name}-${viewport}-toc-hover.png`;await page.screenshot({path:resolve(out,hoverFilename)});entry[name].screenshots.tocHover={file:hoverFilename,...state};
 await page.close();
}
await browser.close();await writeFile(path,JSON.stringify(data,null,2)+'\n');
