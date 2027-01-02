import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

// Point at an extracted release to replay the same fixture with its published assets.
const assets = process.env.LDS_FRAGMENT_VENDOR
  ? pathToFileURL(resolve(process.env.LDS_FRAGMENT_VENDOR) + sep)
  : new URL('../', import.meta.url);

async function fixture(t, { header = false, short = false } = {}) {
  const directory = await mkdtemp(join(tmpdir(), 'lds-fragment-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const file = join(directory, 'reading.html');
  const entries = [['context', 'Context'], ['detail', 'Detail'], ['sample', 'Sample'], ['review', 'Review']];
  await writeFile(file, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Near-end fragment</title>
${['tokens', 'foundations', 'layout', 'components'].map(name =>
    `<link rel="stylesheet" href="${new URL('styles/' + name + '.css', assets)}">`).join('\n')}
<style>
  ${header ? '' : ':root { --lds-header-height: 0px }'}
  ${short ? '' : '.first { height: 450px } .second { height: 1300px }'}
  .brief { height: 28px }
</style>
${header ? `<header class="lds-page-header"><div class="lds-header-inner">
  <a class="lds-brand" href="reading.html">LDS</a>
  <div class="lds-header-tools"><a class="lds-header-lab" href="#sample">Sample</a>
  <select class="lds-compact-nav" aria-label="Chapters" disabled>
  <option value="">Outline</option>${entries.map(([id, name]) => `<option value="${id}">${name}</option>`).join('')}
  </select></div>
</div></header>` : ''}
<div class="lds-page-shell">
  <details open class="lds-toc"><summary>Outline</summary><nav><ul>
  ${entries.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}
  </ul></nav></details>
  <main class="lds-page-content"><article class="lds-reading">
    <h1>Independent worksheet</h1>
    <h2 id="context" tabindex="-1">Context</h2><p class="first">First section.</p>
    <h2 id="detail" tabindex="-1">Detail</h2><p class="second">Second section.</p>
    <h2 id="sample" tabindex="-1">Sample</h2><p class="brief">Near-end target.</p>
    <h2 id="review" tabindex="-1">Review</h2><p class="brief">Last chapter.</p>
  </article></main>
</div>
<script src="${new URL('runtime/page-shell.js', assets)}"></script>
</html>`);
  return pathToFileURL(file).href;
}

async function position(page, id = 'sample', script = true) {
  if (script) {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
  }
  return page.evaluate(id => {
    const root = document.documentElement;
    const target = document.getElementById(id);
    const rect = target.getBoundingClientRect();
    return {
      hash: location.hash,
      y: scrollY,
      max: Math.max(0, root.scrollHeight - innerHeight),
      height: innerHeight,
      width: root.clientWidth,
      scrollWidth: root.scrollWidth,
      top: rect.top,
      bottom: rect.bottom,
      margin: parseFloat(getComputedStyle(target).scrollMarginBlockStart),
      current: [...document.querySelectorAll('.lds-toc [aria-current="location"]')].map(link => link.hash),
      compact: document.querySelector('.lds-compact-nav')?.title,
      focus: document.activeElement.id || document.activeElement.tagName,
    };
  }, id);
}

function clamped(state, script = true) {
  assert.equal(state.hash, '#sample');
  assert(state.max > 2 && Math.abs(state.y - state.max) <= 2, JSON.stringify(state));
  assert(state.top > state.margin + 2 && state.top < state.height, JSON.stringify(state));
  assert.equal(state.scrollWidth, state.width);
  assert.deepEqual(state.current, script ? ['#sample'] : []);
}

async function choose(page, id) {
  const compact = page.locator('.lds-compact-nav');
  if (await compact.isVisible()) {
    await compact.focus();
    await compact.selectOption(id);
  } else {
    const toc = page.locator('.lds-toc');
    if (!await toc.evaluate(element => element.open)) await toc.locator('summary').press('Enter');
    await toc.locator(`a[href="#${id}"]`).press('Enter');
  }
  await page.waitForFunction(id => location.hash === '#' + id && document.activeElement.id === id, id);
}

async function visitAnotherFile(page, url) {
  const other = new URL('other.html', url);
  await writeFile(other, '<!doctype html><title>Another document</title>');
  await page.goto(other.href);
}

for (const [header, width] of [[false, 320], [false, 1280], [true, 390], [true, 1440]]) {
  test(`near-end fragment refresh at ${width}px ${header ? 'with' : 'without'} a Header`, async t => {
    const url = await fixture(t, { header });
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true, viewport: { width, height: 500 } });
    page.setDefaultTimeout(4000);
    await page.goto(url + '#sample');
    clamped(await position(page));

    await page.goto(url);
    await choose(page, 'sample');
    const selected = await position(page);
    assert.equal(selected.focus, 'sample');
    clamped(selected);
    await page.reload();
    const refreshed = await position(page);
    t.diagnostic(JSON.stringify({ browser: browser.version(), selected, refreshed }));
    clamped(refreshed);
    assert(Math.abs(refreshed.y - selected.y) <= 2);
    if (header) assert.equal(refreshed.compact, '当前章节：Sample');

    await page.mouse.move(width / 2, 250);
    await page.mouse.wheel(0, -120);
    await page.waitForFunction(y => scrollY < y - 80, refreshed.y);
    const away = await position(page);
    assert(away.top < away.height, 'the fragment may still be visible when the reader has moved away');
    assert.deepEqual(away.current, ['#detail']);
    await page.reload();
    const restored = await position(page);
    t.diagnostic(JSON.stringify({ away, restored }));
    assert.equal(restored.hash, '#sample');
    assert(Math.abs(restored.y - away.y) <= 2, JSON.stringify({ away, restored }));
    assert.deepEqual(restored.current, ['#detail']);

    await choose(page, 'sample');
    clamped(await position(page));
    await page.setViewportSize({ width: width >= 1200 ? 390 : 1440, height: 760 });
    clamped(await position(page));
  });
}

test('browser history preserves the saved reading position and current chapter', async t => {
  const url = await fixture(t, { header: true });
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
  await page.goto(url);
  await choose(page, 'detail');
  const ordinary = await position(page, 'detail');
  assert(Math.abs(ordinary.top - ordinary.margin) <= 2);
  await page.reload();
  const ordinaryRefresh = await position(page, 'detail');
  assert.equal(ordinaryRefresh.hash, '#detail');
  assert.deepEqual(ordinaryRefresh.current, ['#detail']);
  assert(Math.abs(ordinaryRefresh.y - ordinary.y) <= 2);
  await choose(page, 'sample');
  clamped(await position(page));
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, -550);
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current]')?.hash === '#detail');
  const away = await position(page);
  await page.goBack();
  const back = await position(page, 'detail');
  assert.equal(back.hash, '#detail');
  assert.deepEqual(back.current, ['#detail']);
  assert(Math.abs(back.y - ordinary.y) <= 2);
  await page.goForward();
  const forward = await position(page);
  t.diagnostic(JSON.stringify({ ordinary, ordinaryRefresh, away, back, forward }));
  assert.equal(forward.hash, '#sample');
  assert.deepEqual(forward.current, away.current);
  assert(Math.abs(forward.y - away.y) <= 2);

  await choose(page, 'sample');
  const clampedPosition = await position(page);
  clamped(clampedPosition);
  await visitAnotherFile(page, url);
  await page.goBack();
  const returned = await position(page);
  t.diagnostic(JSON.stringify({ clampedPosition, returned }));
  clamped(returned);
  assert(Math.abs(returned.y - clampedPosition.y) <= 2);
});

test('a detached anchor stays detached at the same geometry after reload and history traversal', { timeout: 45000 }, async t => {
  const url = await fixture(t, { header: true });
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 390, height: 500 } });
  page.setDefaultTimeout(5000);
  await page.goto(url);
  await choose(page, 'sample');
  const selected = await position(page);
  clamped(selected);
  await page.mouse.move(195, 250);
  await page.mouse.wheel(0, -120);
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current]')?.hash === '#detail');
  await page.keyboard.press('End');
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current]')?.hash === '#review');

  // replaceState must preserve the marker for this entry and the caller's own state.
  await page.evaluate(() => history.replaceState(['caller', 1], ''));
  const naturalEnd = await position(page);
  assert.equal(naturalEnd.y, selected.y, 'legitimate clamping and natural scrolling have the same geometry');
  const detached = async () => {
    const state = await position(page);
    assert.equal(state.hash, '#sample');
    assert.equal(state.y, naturalEnd.y);
    assert.deepEqual(state.current, ['#review']);
    assert.equal(state.compact, '当前章节：Review');
    assert.deepEqual(await page.evaluate(() => history.state), ['caller', 1]);
    return state;
  };
  await page.reload();
  const refreshed = await detached();
  await visitAnotherFile(page, url);
  await page.goBack();
  const returned = await detached();

  // Navigation to the same fragment makes a fresh history entry.
  await page.goto(url + '#sample');
  clamped(await position(page));
  await page.goBack();
  const sameDocumentBack = await detached();
  await page.goForward();
  clamped(await position(page));

  // Choosing the old entry's fragment again explicitly reattaches it.
  await page.goBack();
  await detached();
  await choose(page, 'sample');
  const selectedAgain = await position(page);
  clamped(selectedAgain);
  await page.reload();
  clamped(await position(page));
  t.diagnostic(JSON.stringify({ selected, naturalEnd, refreshed, returned, sameDocumentBack, selectedAgain }));
});

async function nativePosition(page) {
  for (let attempt = 0; attempt < 40; attempt++) {
    const state = await position(page, 'sample', false);
    if (state.hash === '#sample' && state.max > 2 && state.y === state.max) return state;
    await delay(50);
  }
  assert.fail('Native fragment position did not settle at the page end');
}

test('empty and invalid fragments, unscrollable page, and native no-script navigation', { timeout: 45000 }, async t => {
  const url = await fixture(t);
  const short = await fixture(t, { short: true });
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const hash of ['', '#missing']) {
    const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 500 } });
    await page.goto(url + hash);
    assert.deepEqual((await position(page)).current, ['#context']);
    await page.keyboard.press('End');
    await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current]')?.hash === '#review');
    await page.reload();
    const state = await position(page);
    assert.equal(state.hash, hash);
    assert.deepEqual(state.current, ['#review']);
    assert(Math.abs(state.y - state.max) <= 2);
    await page.close();
  }

  const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 900 } });
  await page.goto(short + '#sample');
  await page.reload();
  const state = await position(page, 'context');
  assert.equal(state.max, 0);
  assert.equal(state.hash, '#sample');
  assert.deepEqual(state.current, ['#context']);

  const native = await browser.newPage({ offline: true, javaScriptEnabled: false, viewport: { width: 320, height: 500 } });
  await native.goto(url);
  await native.locator('.lds-toc a[href="#sample"]').press('Enter');
  const before = await nativePosition(native);
  clamped(before, false);
  assert.equal(before.focus, 'sample');
  await native.reload();
  const after = await nativePosition(native);
  t.diagnostic(JSON.stringify({ before, after }));
  clamped(after, false);
  assert(Math.abs(after.y - before.y) <= 2);
});
