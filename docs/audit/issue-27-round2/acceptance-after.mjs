import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const out = resolve('docs/audit/issue-27-round2');
const pages = { preview: '/Users/linko/Downloads/LDS-P0-preview.html', after: resolve('showcase/infrastructure.html'), agent: resolve('showcase/agent-runtime.html'), index: resolve('showcase/index.html') };
const viewports = [[1920,1080],[1440,900],[1366,768],[768,1024],[390,844],[375,812]];
const selectors = {
  page: 'body', header: '.lds-page-header', reading: '#introduction', handout: '#handout', h1: '#page-title', introMeta: '#introduction header .lds-meta', introDescription: '#introduction header > p:last-child', h2: '#introduction-title', guide: '.lds-guide', guideLabel: '.lds-guide h3', guideText: '.lds-guide p', objectives: '.lds-objectives', objectivesItem: '.lds-objectives li', bodyText: '#mechanism > p', bodyHeading: '#mechanism > h3', inlineCode: '#mechanism code', toc: '.lds-toc', tocSummary: '.lds-toc summary', tocNormal: '.lds-toc a[href="#mechanism"]', tocCurrent: '.lds-toc a[aria-current]', link: '.lds-lesson-nav a', takeaway: {preview: '.takeaway', before: '.lds-takeaway'}, takeawayLabel: {preview: '.takeaway::before', before: '.lds-takeaway-label'}, takeawayKey: {preview: '.takeaway .key', before: '.lds-takeaway strong'}, takeawayExplanation: {preview: '.takeaway', before: '.lds-takeaway p:last-child'}, figure: '#figure', figureHeader: '.lds-figure-header', figureNumber: '.lds-figure-number', figureTitle: '#figure-title', figureOpen: '.lds-figure-open', figureMedia: '.lds-figure-media', figureCaption: '#figure-caption', figureAlternative: '.lds-figure-alternative summary', node: '.lds-diagram-node:not([data-state]) rect', decision: '.lds-diagram-node[data-state="current"] rect', flow: '.lds-diagram-flow:not(.lds-diagram-error)', errorFlow: '.lds-diagram-flow.lds-diagram-error', handoutText: '#handout > p', code: '#handout pre code', review: '#review'
  , marker: '.lds-diagram marker .lds-diagram-marker', markerError: '.lds-diagram marker .lds-diagram-marker-error'
};
const regions = { top: null, introduction: '#page-title', guide: '.lds-guide', objectives: '.lds-objectives', mechanism: '#mechanism', takeaway: '#figure', figure: '#figure', caption: '#figure-caption', handout: '#handout', code: '#handout pre', review: '#review' };
const browser = await chromium.launch({headless: true});
const data = { capturedAt: new Date().toISOString(), browser: browser.version(), pages, viewports: {} };
await mkdir(out, {recursive:true});
for (const [width,height] of viewports) {
  const label = `${width}x${height}`;
  data.viewports[label] = {};
  for (const [name,file] of Object.entries(pages)) {
    const page = await browser.newPage({viewport:{width,height}, deviceScaleFactor:1, reducedMotion:'reduce', offline:true});
    const errors=[], network=[];
    page.on('pageerror', e=>errors.push(String(e)));
    page.on('request', r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:')) network.push(r.url());});
    await page.goto(pathToFileURL(file).href, {waitUntil:'load'});
    await page.evaluate(() => document.fonts.ready);
    if (name === 'preview') {
      if (!await page.locator('html').evaluate(el => el.classList.contains('p0'))) await page.getByRole('button', {name:'P0 调整'}).click();
      assert.equal(await page.getByRole('button', {name:'P0 调整'}).getAttribute('aria-pressed'),'true');
      assert(await page.locator('html').evaluate(el => el.classList.contains('p0')));
    }
    const record = {url:page.url(), title:await page.title(), screenshots:{}, errors, network};
    data.viewports[label][name] = record;
    const capture = async (region, selector, offset=100) => {
      if (selector) {
        const target = page.locator(selector).first();
        if (!await target.count()) { record.screenshots[region] = {missing: selector}; return; }
        await target.evaluate((el, top) => window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - top)), offset);
      } else await page.evaluate(() => window.scrollTo(0,0));
      await page.waitForTimeout(100);
      const state = await page.evaluate(selector => {const r=selector && document.querySelector(selector)?.getBoundingClientRect(); return {scrollY:scrollY, targetTop:r?.top ?? null, targetLeft:r?.left ?? null};},selector);
      const filename = `after-${name}-${label}-${region}.png`;
      await page.screenshot({path:resolve(out,filename),animations:'disabled'});
      record.screenshots[region] = {file:filename, ...state};
    };
    if (name === 'index' || (name === 'agent' && ![1366,390].includes(width))) { await capture('top',null); await page.close(); continue; }
    // Capture native disclosure only after the closed-state screenshots.
    for (const [region,original] of Object.entries(regions)) {
      const selector=name==='agent' ? ({takeaway:'.lds-figure',figure:'.lds-figure',caption:'.lds-figure-caption',code:'details.lds-source pre'}[region] ?? original) : original;
      if (region === 'code') { const details=page.locator('details.lds-source').filter({has:page.locator('pre')}).first(); if (!await details.evaluate(e=>e.open)) await details.locator('summary').click(); }
      await capture(region,selector,region === 'takeaway' ? 500 : 100);
    }
    // Return to introduction before recording the current TOC item.
    await page.evaluate(() => window.scrollTo(0,0));
    await page.waitForTimeout(150);
    record.styles = await page.evaluate(({selectors,name}) => {
      const props=['color','backgroundColor','fontSize','fontWeight','fontFamily','lineHeight','letterSpacing','textAlign','textDecorationLine','display','position','width','maxWidth','height','marginTop','marginBottom','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderTopStyle','borderTopColor','borderLeftWidth','borderLeftStyle','borderLeftColor','borderRadius','gap','stroke','strokeWidth','fill'];
      const round=n=>Math.round(n*100)/100;
      const hex=v=>{const m=v.match(/^rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/); if(!m)return null; const h=m.slice(1,4).map(x=>Math.round(+x).toString(16).padStart(2,'0')).join('');return '#'+h+(m[4]!==undefined&&+m[4]<1?Math.round(+m[4]*255).toString(16).padStart(2,'0'):'');};
      const result={};
      for(const [key,sel] of Object.entries(selectors)) {
        const selector=typeof sel==='string'?sel:sel[name==='preview'?'preview':'before']; const pseudo=selector.endsWith('::before')?'::before':null; const el=document.querySelector(pseudo?selector.slice(0,-8):selector);
        if(!el){result[key]=null;continue;}
        const css=getComputedStyle(el,pseudo),r=el.getBoundingClientRect(), values={};
        for(const p of props){const v=css[p]; values[p]=v; if(/color|fill|stroke/i.test(p)&&hex(v)) values[p+'Hex']=hex(v);}
        result[key]={selector,text:el.textContent.trim().slice(0,160),rect:{x:round(r.x),y:round(r.y),width:round(r.width),height:round(r.height),documentY:round(r.y+scrollY)},...values};
      }
      const root=getComputedStyle(document.documentElement);result.tokens=Object.fromEntries(['--bg-page','--text-heading','--text-primary','--text-secondary','--text-secondary-tinted','--reading-body','--reading-heading','--reading-emphasis','--link-text','--layout-reading','--layout-handout'].map(k=>[k,root.getPropertyValue(k).trim()]));
      return result;
    },{selectors,name});
    const toc=page.locator('.lds-toc');
    if(!await toc.evaluate(e=>e.open)) await toc.locator('summary').click();
    await capture('toc','.lds-toc');
    const normal=page.locator('.lds-toc a[href="#mechanism"]');
    if(await normal.isVisible()) {
      await normal.hover();
      record.hover=await normal.evaluate(el=>{const s=getComputedStyle(el);return {color:s.color,backgroundColor:s.backgroundColor,borderLeftColor:s.borderLeftColor,borderLeftWidth:s.borderLeftWidth,fontWeight:s.fontWeight};});
      await page.screenshot({path:resolve(out,`after-${name}-${label}-toc-hover.png`)});
      record.screenshots.tocHover={file:`after-${name}-${label}-toc-hover.png`,scrollY:await page.evaluate(()=>scrollY)};
      await page.mouse.move(width-1,height-1);
    } else record.hover={unavailable:'TOC link not visible at this viewport'};
    await page.close();
  }
}
await browser.close();
await writeFile(resolve(out,'metrics-after.json'),JSON.stringify(data,null,2)+'\n');
console.log(`Recorded ${Object.keys(data.viewports).length} viewports to ${out}`);
