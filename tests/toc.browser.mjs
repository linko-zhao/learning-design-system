import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

async function current(page, hash) {
  await page.waitForFunction(expected => {
    const links = document.querySelectorAll('.lds-toc [aria-current="location"]');
    return links.length === 1 && links[0].hash === expected;
  }, hash);
}

async function cardSize(link) {
  return link.evaluate(a => {
    const style = getComputedStyle(a);
    return {
      width: a.offsetWidth,
      height: a.offsetHeight,
      rounded: parseFloat(style.borderRadius) > 0,
      decoration: style.textDecorationLine,
      wraps: a.clientHeight >= 2 * parseFloat(style.lineHeight) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
      fits: a.scrollWidth === a.clientWidth && a.scrollHeight === a.clientHeight,
    };
  });
}

async function checkFocus(item) {
  assert(await item.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const toc = element.closest('.lds-toc').getBoundingClientRect();
    const header = document.querySelector('.lds-page-header').getBoundingClientRect();
    // Native scrolling rounds to whole CSS pixels.
    return element.matches(':focus-visible')
      && rect.top >= Math.max(header.bottom, toc.top) - 0.5
      && rect.bottom <= Math.min(innerHeight, toc.bottom) + 0.5;
  }), `Expected visible keyboard focus on ${item}`);
}

async function traverse(page, items, key) {
  for (const item of items) {
    await page.keyboard.press(key);
    await checkFocus(item);
  }
}

test('inline TOC keeps forward and reverse keyboard focus clear of the sticky header', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 768, height: 1024 } });
  await page.goto(new URL('../showcase/index.html', import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  const summary = page.locator('.lds-toc summary');
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    if (await summary.evaluate(element => element === document.activeElement)) break;
  }
  await checkFocus(summary);
  await page.keyboard.press('Enter');
  const links = await page.locator('.lds-toc a').all();
  assert(links.length >= 11);
  await traverse(page, links, 'Tab');
  await traverse(page, [summary, ...links.slice(0, -1)].reverse(), 'Shift+Tab');
});

for (const slug of ['agent-runtime', 'infrastructure']) test(`${slug}: TOC cards and keyboard navigation`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(4000);
  await page.goto(new URL(`../showcase/${slug}.html`, import.meta.url).href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const link = document.querySelector('.lds-toc a[href="#mechanism"]');
    link.textContent += ' · implementationConstraints';
    document.querySelector('main p').append(link.cloneNode(true));
  });
  assert.equal(await page.locator('main p a').first().evaluate(a => getComputedStyle(a).textDecorationLine), 'underline');
  const toc = page.locator('.lds-toc');
  const summary = toc.locator('summary');
  const link = toc.locator('a[href="#mechanism"]');
  await current(page, '#introduction');
  const initial = await cardSize(link);
  assert(initial.rounded && initial.fits && initial.wraps);
  assert.equal(initial.decoration, 'none');
  await link.hover();
  assert.deepEqual(await cardSize(link), initial);
  await link.click();
  await current(page, '#mechanism');
  assert.deepEqual(await cardSize(link), initial);
  assert(await link.evaluate(a => getComputedStyle(a).borderInlineStartColor === getComputedStyle(a).color));
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await current(page, '#review');
  await page.evaluate(() => scrollTo(0, 0));
  await current(page, '#introduction');
  assert.deepEqual(await cardSize(link), initial);

  await toc.locator('ul').evaluate(list => {
    for (let i = 0; i < 24; i++) {
      const item = list.lastElementChild.cloneNode(true);
      item.querySelector('a').hash = 'extra-' + i;
      list.append(item);
    }
  });
  const startY = await page.evaluate(() => scrollY);
  await summary.focus();
  const links = toc.locator('a');
  const cards = await links.all();
  await traverse(page, cards, 'Tab');
  assert(await links.last().evaluate(a => {
    const rail = a.closest('.lds-toc');
    const bounds = rail.getBoundingClientRect();
    const rect = a.getBoundingClientRect();
    const style = getComputedStyle(a);
    return rail.scrollTop > 0 && rect.top >= bounds.top && rect.bottom <= bounds.bottom
      && a.matches(':focus-visible') && style.outlineStyle === 'solid'
      && parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth) <= 0;
  }));
  assert.equal(await page.evaluate(() => scrollY), startY);
  await traverse(page, [summary, ...cards.slice(0, -1)].reverse(), 'Shift+Tab');
  assert.equal(await page.evaluate(() => scrollY), startY);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  assert(await summary.evaluate(s => s === document.activeElement && !s.parentElement.open));

  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await summary.press('Enter');
  await link.waitFor({ state: 'visible' });
  assert((await cardSize(link)).fits);
  await link.press('Enter');
  await current(page, '#mechanism');
  assert.equal(await link.isVisible(), false);
});

for (const [slug, previous] of [['agent-runtime', '#experiment'], ['infrastructure', '#handout']]) {
  test(`${slug}: TOC follows disclosure height changes without scrolling`, async t => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(4000);
    await page.goto(new URL(`../showcase/${slug}.html`, import.meta.url).href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      scrollTo(0, document.documentElement.scrollHeight);
    });
    await current(page, '#review');
    const bottom = await page.evaluate(() => scrollY);
    const summary = page.locator('main details > summary').last();
    await summary.click();
    await current(page, previous);
    assert.equal(await page.evaluate(() => scrollY), bottom);
    await summary.click();
    await current(page, '#review');
    assert.equal(await page.evaluate(() => scrollY), bottom);
  });
}
