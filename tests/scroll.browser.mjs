import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const sizes = [[2560, 1440], [1920, 1080], [1536, 864], [1440, 900], [1366, 768], [1280, 720],
  [1201, 641], [1200, 641], [1199, 641], [1440, 640], [1440, 639], [1024, 768], [768, 1024], [390, 844], [320, 568]];
const audit = path => new URL('../docs/audit/' + path, import.meta.url);
const update = process.env.SCROLL_UPDATE_ARTIFACTS === '1';

async function trace() {
  const root = document.documentElement;
  const toc = document.querySelector('.lds-toc');
  const links = [...toc.querySelectorAll('a')];
  const targets = links.map(link => document.querySelector(link.hash));
  const select = selector => [...document.querySelectorAll('main ' + selector)];
  const sections = select(':is(.lds-reading,.lds-wide,.lds-handout,.lds-workbench)');
  const media = select('.lds-figure-media > :is(img,svg)');
  // Both references place ordinary illustrations alongside the mechanism prose.
  // Infrastructure also sets .lds-reading on the figure itself.
  const prose = document.querySelector('#mechanism > p');
  const parts = select(':is(.lds-figure, .lds-figure-media, .lds-figure > figcaption)');
  const blocks = [...select(':is(.lds-figure,.lds-workbench)'), ...media];
  const box = el => el.getBoundingClientRect();
  const rect = ({ left, top, right, bottom }) => [left, top, right, bottom];
  const visible = (el, bounds) => {
    const r = box(el);
    return el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
      r.width > 0 && r.height > 0 && r.left >= bounds.left && r.right <= bounds.right &&
      r.top >= bounds.top && r.bottom <= bounds.bottom;
  };
  const sticky = innerWidth >= 1200 && innerHeight > 640;
  const frame = () => new Promise(requestAnimationFrame);
  await document.fonts.ready;
  await Promise.all([...document.images].map(img => img.decode()));
  const layout = () => JSON.stringify([root.scrollHeight, ...[toc, ...sections, ...blocks].map(el => rect(box(el)))]);
  let previous;
  do {
    previous = layout();
    await frame();
    await frame();
  } while (previous !== layout());
  const end = root.scrollHeight - innerHeight;
  const positions = new Set([0, end]);
  for (let y = 0; y < end; y += Math.floor(innerHeight / 4)) positions.add(y);
  for (const el of blocks) {
    const { top, bottom } = box(el);
    for (const edge of [top - innerHeight, top, (top + bottom - innerHeight) / 2, bottom - innerHeight, bottom]) {
      for (const delta of [-2, 0, 2]) positions.add(Math.min(end, Math.max(0, Math.round(edge + scrollY) + delta)));
    }
  }
  const forward = [...positions].sort((a, b) => a - b);
  const frames = [];
  const content = select('*');
  const viewport = [innerWidth, innerHeight];
  const names = blocks.map(el => el.id || el.getAttribute('aria-labelledby') || el.tagName);
  let min = Infinity, max = -Infinity;
  for (const [phase, steps] of [['down', forward], ['up', forward.slice(0, -1).reverse()], ['fast', [end, 0, end, 0]]]) {
    for (const y of steps) {
      // Register after the shell's scroll handler so its rAF has updated aria-current before sampling.
      if (scrollY !== y) {
        await new Promise(resolve => {
          addEventListener('scroll', () => requestAnimationFrame(resolve), { once: true });
          scrollTo(0, y);
        });
      } else await frame();
      const rail = box(toc);
      const axes = sections.map(box).map(r => (r.left + r.right) / 2);
      const current = links.filter(link => link.hasAttribute('aria-current'));
      const record = { phase, scrollY, left: rail.left, rail: rect(rail), center: root.clientWidth / 2,
        axes, blocks: blocks.map(el => rect(box(el))), current: current.map(link => link.hash) };
      frames.push(record);
      const check = (ok, reason) => {
        if (!ok) throw Error(reason + ' ' + JSON.stringify({ path: location.pathname, viewport, y, min, max, names, ...record }));
      };
      check(scrollY === y && media.length && document.querySelector('#experiment'), 'scroll coverage');
      check(sticky === (getComputedStyle(toc).position === 'sticky'), 'rail mode');
      min = Math.min(min, rail.left);
      max = Math.max(max, rail.left);
      check(!sticky || max - min <= 1, 'rail displacement');
      check(axes.every(x => Math.abs(x - record.center) <= 1), 'reading axis');
      const reading = box(prose);
      for (const el of [...parts, ...media]) {
        const r = box(el);
        check(r.width > 0 && r.left >= reading.left && r.right <= reading.right,
          'image outside reading ' + JSON.stringify({ element: el.tagName, bounds: rect(r), reading: rect(reading) }));
      }
      for (const img of media) {
        const r = box(img);
        const bounds = box(img.closest('.lds-reading'));
        check(r.left >= bounds.left && r.right <= bounds.right, 'image outside reading');
        const ratio = img.viewBox ? img.viewBox.baseVal.width / img.viewBox.baseVal.height : img.naturalWidth / img.naturalHeight;
        check(r.width > 0 && r.height > 0 && Math.abs(r.width - ratio * r.height) <= 1, 'image ratio');
      }
      check(root.scrollWidth === root.clientWidth, 'page overflow');
      for (const el of content) {
        const r = box(el);
        check(!r.width || !r.height || r.top >= rail.bottom || r.bottom <= rail.top ||
          r.left >= rail.right || r.right <= rail.left, 'toc overlap ' + el.tagName);
      }
      for (const link of links) {
        const css = getComputedStyle(link);
        check(css.textDecorationLine === 'none' && parseFloat(css.borderInlineStartWidth) === (link.ariaCurrent === 'location' ? 2 : 1), 'toc rail marker');
      }
      const line = parseFloat(getComputedStyle(targets[0]).scrollMarginTop) + 1;
      const target = scrollY >= end - 2 ? targets.at(-1) : targets.findLast(el => box(el).top <= line) ?? targets[0];
      check(current.length === 1 && current[0].ariaCurrent === 'location' && current[0].hash === '#' + target.id,
        'expected current #' + target.id);
      if (sticky) {
        check(visible(toc, { left: 0, top: 0, right: root.clientWidth, bottom: innerHeight }), 'hidden rail');
        check(visible(current[0], rail), 'hidden current link');
      }
    }
  }
  return { viewport, names, axes: sections.map(el => el.id), min, max, frames };
}

async function load(page, slug, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(new URL('../showcase/' + slug + '.html', import.meta.url).href);
}

describe('continuous reading', { concurrency: true }, () => {
  for (const slug of ['agent-runtime', 'infrastructure']) test(slug, { timeout: 120000 }, t => checkReference(t, slug));
});

async function checkReference(t, slug) {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  const traces = [];
  for (const [width, height] of sizes) {
    await load(page, slug, width, height);
    traces.push(await page.evaluate(trace));
    if (update && [1366, 390].includes(width)) {
      const target = width === 1366 ? '#experiment' : '.lds-figure-media';
      await page.locator(target).evaluate(el => el.scrollIntoView({ block: el.id === 'experiment' ? 'start' : 'center' }));
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await page.waitForFunction(selector => {
        const r = document.querySelector(selector).getBoundingClientRect();
        return r.top > 0 && r.top < innerHeight && (selector === '#experiment' || r.bottom <= innerHeight);
      }, target);
      await page.screenshot({ path: fileURLToPath(audit('screenshots/scroll-' + slug + '-' + width + '.png')) });
    }
    const toc = page.locator('.lds-toc');
    if (width < 1200) {
      assert(!await toc.evaluate(el => el.open));
      await toc.locator('summary').press('Enter');
      await toc.locator('a[href="#experiment"]').press('Enter');
      await page.waitForFunction(() => !document.querySelector('.lds-toc').open &&
        document.activeElement.id === 'experiment' &&
        Math.abs(document.activeElement.getBoundingClientRect().top - parseFloat(getComputedStyle(document.activeElement).scrollMarginTop)) <= 1 &&
        location.hash === '#experiment' &&
        document.querySelector('.lds-toc [aria-current="location"]').hash === '#experiment', null, { timeout: 3000 });
    }
  }
  if (update) await writeFile(audit('scroll-' + slug + '.json'), JSON.stringify(traces).replaceAll('},{', '},\n{') + '\n');
}

test('reject rail movement, illustration overflow and hidden navigation independently', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  await load(page, 'agent-runtime', 1366, 768);
  await page.evaluate(() => addEventListener('scroll', () => {
    const toc = document.querySelector('.lds-toc');
    toc.style.translate = '-8px';
    requestAnimationFrame(() => requestAnimationFrame(() => toc.style.removeProperty('translate')));
  }, { once: true }));
  await assert.rejects(page.evaluate(trace), /rail displacement/);
  await load(page, 'infrastructure', 390, 844);
  await page.addStyleTag({ content: '.lds-figure-media svg { max-inline-size:none!important; inline-size:200%!important }' });
  await assert.rejects(page.evaluate(trace), /image outside reading/);
  await load(page, 'infrastructure', 1024, 768);
  await page.addStyleTag({ content: `
    figure#figure.lds-reading { max-inline-size:none!important; inline-size:800px!important; margin-inline:calc((100% - 800px) / 2)!important }
    .lds-figure-media svg { inline-size:100%!important }
  ` });
  await assert.rejects(page.evaluate(trace), /image outside reading .*FIGURE/);
  for (const [selector, reason] of [['.lds-toc', /hidden rail/], ['.lds-toc [aria-current]', /hidden current link/]]) {
    await load(page, 'agent-runtime', 1366, 768);
    await page.addStyleTag({ content: selector + ' { visibility:hidden!important }' });
    await assert.rejects(page.evaluate(trace), reason);
  }
});
