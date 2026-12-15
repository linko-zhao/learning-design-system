import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

function waitForAlignment(page, timeout) {
  return page.waitForFunction(() => {
    const target = document.getElementById('experiment');
    return document.documentElement.hasAttribute('data-lds-anchored')
      && Math.abs(target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginBlockStart)) <= 1
      && document.querySelector('.lds-toc [aria-current="location"]')?.hash === '#experiment';
  }, null, { timeout });
}

for (const slug of ['infrastructure', 'agent-runtime']) test(`${slug}: repeat fragment navigation during reflow`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
  const url = new URL(`../showcase/${slug}.html#experiment`, import.meta.url).href;
  assert(await page.goto(url), 'start with a new document');
  const aligned = () => waitForAlignment(page, 2000);
  await aligned();
  // Force the browser to scroll to the same fragment before the pending resize frame.
  await page.evaluate(() => {
    document.querySelector('main').style.paddingTop = '100px';
    dispatchEvent(new Event('resize'));
    const link = document.createElement('a');
    link.href = '#experiment';
    document.body.append(link);
    link.click();
  });
  await aligned();
  for (const width of [1199, 390, 1200, 320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await aligned();
  }
  const leftAt = await page.evaluate(() => {
    scrollBy(0, -700);
    dispatchEvent(new Event('resize'));
    return scrollY;
  });
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current="location"]')?.hash !== '#experiment', null, { timeout: 2000 });
  await page.evaluate(() => {
    history.scrollRestoration = 'manual';
    history.pushState(null, '', '#introduction');
  });
  await page.goBack();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(page.url(), url);
  assert(Math.abs(await page.evaluate(() => scrollY) - leftAt) <= 2, 'preserve history restoration');
});

for (const slug of ['infrastructure', 'agent-runtime']) test(`${slug}: repeat fragment after scrolling away`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(3000);
  const url = new URL(`../showcase/${slug}.html#experiment`, import.meta.url).href;
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await waitForAlignment(page, 3000);
  // Reproduce the browser following the initial fragment after late layout changes.
  await page.evaluate(async () => {
    document.querySelector('main').style.paddingTop = '100px';
    document.getElementById('experiment').scrollIntoView();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await waitForAlignment(page, 3000);
  await page.evaluate(() => scrollBy(0, -700));
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-lds-anchored'));
  assert.equal(await page.goto(url), null, 'same-document navigation');
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current="location"]')?.hash === '#experiment');
  await page.setViewportSize({ width: 390, height: 900 });
  await waitForAlignment(page, 3000);
});
