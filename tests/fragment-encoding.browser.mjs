import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

test('TOC resolves Unicode, encoded and literal percent fragments offline', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'lds-fragments-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'index.html');
  const runtime = await readFile(new URL('../runtime/page-shell.js', import.meta.url), 'utf8');
  await writeFile(file, `<!doctype html><meta charset="utf-8">
    <style>
      :root[data-lds-anchored] { overflow-anchor: none }
      h2 { margin: 0; height: 120vh; scroll-margin-block-start: 32px }
    </style>
    <div class="lds-page-shell">
      <details class="lds-toc"><summary>目录</summary>
        <a href="#intro">intro</a>
        <a href="#第二章">第二章</a>
        <a href="#%E7%BB%83%E4%B9%A0">练习</a>
        <a href="#进度100%">进度100%</a>
        <a href="#%FF">Missing</a>
      </details>
      <main><h2 id="intro">intro</h2><h2 id="第二章">第二章</h2>
        <h2 id="练习">练习</h2><h2 id="进度100%">进度100%</h2></main>
    </div><script>${runtime}</script>`);
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(3000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  async function check(id) {
    await page.waitForFunction(id => {
      const target = document.getElementById(id);
      const expectedTop = Math.min(32, target.getBoundingClientRect().top + scrollY);
      return document.documentElement.hasAttribute('data-lds-anchored')
        && Math.abs(target.getBoundingClientRect().top - expectedTop) <= 1;
    }, id);
    assert.deepEqual(await page.locator('a[aria-current="location"]').allTextContents(), [id]);
  }
  await page.goto(pathToFileURL(file).href + '#第二章');
  await check('第二章');
  await page.setViewportSize({ width: 390, height: 844 });
  await check('第二章');
  for (const id of ['练习', '进度100%', 'intro', '第二章']) {
    await page.locator('summary').press('Enter');
    await page.getByRole('link', { name: id, exact: true }).press('Enter');
    await check(id);
    assert.equal(await page.evaluate(() => document.activeElement.id), id);
    assert.equal(await page.locator('details').evaluate(el => el.open), false);
  }
  assert.deepEqual(errors, []);
});
