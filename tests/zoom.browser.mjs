import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const url = new URL('../showcase/index.html', import.meta.url).href;
const extension = fileURLToPath(new URL('./zoom-extension/', import.meta.url));

test('native Chromium 200% page zoom keeps the offline Showcase usable', async t => {
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    viewport: null,
    offline: true,
    args: ['--window-size=640,760', `--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
  });
  t.after(() => context.close());
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');
  const [page] = context.pages();
  const requests = [];
  page.on('request', request => { if (request.url() !== url) requests.push(request.url()); });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  const screen = () => page.evaluate(() => ({ width: innerWidth, dpr: devicePixelRatio }));
  const before = await screen();
  const zoom = await worker.evaluate(async url => {
    const [tab] = (await chrome.tabs.query({})).filter(tab => tab.url === url);
    await chrome.tabs.setZoom(tab.id, 2);
    return chrome.tabs.getZoom(tab.id);
  }, url);
  assert.equal(zoom, 2);
  await page.waitForFunction(({ width, dpr }) => Math.abs(innerWidth * 2 - width) <= 2 && devicePixelRatio === dpr * 2, before);
  const after = await screen();
  t.diagnostic(`Chromium ${context.browser()?.version() ?? await page.evaluate(() => navigator.userAgent)}: ${before.width} → ${after.width} CSS px, DPR ${before.dpr} → ${after.dpr}`);

  await page.getByRole('button', { name: '检查标题', exact: true }).press('Enter');
  const title = page.getByRole('textbox', { name: '笔记标题', exact: true });
  assert.equal(await title.getAttribute('aria-invalid'), 'true');
  assert(await title.evaluate(input => input === document.activeElement));
  await title.fill('缩放后的笔记');
  await title.press('Enter');
  assert.match(await page.getByRole('form').filter({ has: title }).getByRole('status').innerText(), /标题有效/);
  assert(await page.locator('#diagrams').getByRole('img').first().isVisible());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'zoom must not cause page overflow');
  assert.deepEqual(requests, [], 'the standalone page must not load resources');
  assert.deepEqual(errors, [], 'the offline application must not throw');
});
