import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const url = slug => new URL('../showcase/' + slug + '.html', import.meta.url).href;
const pages = ['index', 'agent-runtime', 'infrastructure'];
const viewport = { width: 320, height: 568 };
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => browser?.close());

async function offline(t, options = {}) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce', offline: true, ...options });
  const errors = [];
  page.on('request', request => { if (!request.url().startsWith('file:')) errors.push(request.url()); });
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  return page;
}
test('figure trigger keeps contrasting hover and pressed colors', async t => {
  const page = await offline(t, { viewport: { width: 1440, height: 900 } });
  await page.goto(url('infrastructure'));
  const button = page.locator('.lds-figure-open').first();
  await button.hover();
  const colors = () => button.evaluate(node => {
    const style = getComputedStyle(node);
    return [style.color, style.backgroundColor];
  });
  assert.deepEqual(await colors(), ['rgb(64, 87, 167)', 'rgb(238, 242, 255)']);
  await page.mouse.down();
  assert.deepEqual(await colors(), ['rgb(255, 255, 255)', 'rgb(37, 56, 111)']);
  await page.mouse.move(0, 0);
  await page.mouse.up();
});
test('decision labels preserve explicit status colors', async t => {
  const page = await offline(t);
  await page.goto(url('agent-runtime'));
  const decision = page.locator('.lds-diagram-decision').first();
  const text = decision.locator('text').first();
  for (const [state, color] of [[null, 'rgb(59, 81, 160)'], ['current', 'rgb(59, 81, 160)'], ['success', 'rgb(83, 107, 88)'], ['wait', 'rgb(119, 103, 79)'], ['error', 'rgb(139, 97, 89)']]) {
    await decision.evaluate((node, value) => value === null ? node.removeAttribute('data-state') : node.setAttribute('data-state', value), state);
    assert.equal(await text.evaluate(node => getComputedStyle(node).fill), color);
  }
});
test('ordinary and error markers retain their distinct colors', async t => {
  const page = await offline(t);
  await page.goto(url('infrastructure'));
  const fill = selector => page.locator(selector).first().evaluate(node => getComputedStyle(node).fill);
  assert.equal(await fill('.lds-diagram-marker'), 'rgb(102, 102, 102)');
  assert.equal(await fill('.lds-diagram-marker-error'), 'rgb(139, 97, 89)');
  assert.equal(await page.locator('.lds-diagram-flow').first().evaluate(node => getComputedStyle(node).stroke), 'rgb(120, 131, 152)');
});
test('decision labels and reading list markers match P0', async t => {
  const page = await offline(t);
  for (const slug of ['infrastructure', 'agent-runtime']) {
    await page.goto(url(slug));
    assert.equal(await page.locator('.lds-diagram-decision text').first().evaluate(node => getComputedStyle(node).fontWeight), '400');
    for (const selector of ['.lds-objectives li', '#review li']) {
      assert.equal(await page.locator(selector).first().evaluate(node => getComputedStyle(node, '::marker').color), 'rgb(100, 122, 191)');
    }
  }
});





test('offline viewer isolates each figure, cycles focus and restores reading position', async t => {
  const page = await offline(t);
  for (const slug of pages) {
    await page.goto(url(slug));
    await page.evaluate(() => document.fonts.ready);
    const triggers = page.locator('.lds-figure-open');
    assert.equal(await triggers.count(), slug === 'index' ? 6 : 1);
    for (const button of await triggers.all()) {
      await button.evaluate(node => { node.scrollIntoView({ block: 'center' }); node.focus(); });
      const position = () => button.evaluate(node => [node.getBoundingClientRect().left, scrollY]);
      const before = await position();
      const figure = button.locator('xpath=ancestor::figure[1]');
      const caption = await figure.locator('figcaption > .lds-figure-caption, figcaption:not(:has(details))').innerText();
      const title = await figure.locator('svg title').first().textContent();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      assert(await dialog.isVisible());
      assert((await dialog.innerText()).includes(caption));
      assert.equal(await dialog.locator('svg title').textContent(), title);
      assert.deepEqual(await position(), before);
      assert(await dialog.evaluate(node => {
        const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
        return new Set(ids).size === ids.length && [...node.querySelectorAll('[marker-end]')].every(edge =>
          node.contains(document.getElementById(edge.getAttribute('marker-end').slice(5, -1))));
      }));
      for (const key of ['Shift+Tab', 'Tab', ...Array(6).fill('Tab')]) {
        await page.keyboard.press(key);
        assert(await dialog.evaluate(node => node.contains(document.activeElement)));
      }
      await dialog.getByRole('button', { name: '原始尺寸' }).click();
      await page.keyboard.press('Escape');
      await page.locator('.lds-viewer').waitFor({ state: 'detached' });
      assert(await button.evaluate(node => node === document.activeElement));
      const [left, y] = await position();
      assert.equal(left, before[0]);
      assert(Math.abs(y - before[1]) <= 1);
    }
  }
});

test('Tab cycles both ways after clicking viewer whitespace, image, caption or controls', async t => {
  const page = await offline(t);
  await page.goto(url('index'));
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#figure-wide .lds-figure-open').click();
  const viewer = page.getByRole('dialog');
  const toolbar = viewer.locator('div').first();
  const [fit, original, close] = await viewer.getByRole('button').all();
  const stage = viewer.locator('.lds-viewer-stage');
  const caption = viewer.locator('.lds-viewer-caption[tabindex="-1"]');
  await caption.waitFor();
  const gap = (await close.boundingBox()).x - (await toolbar.boundingBox()).x - 4;
  const focused = node => document.hasFocus() && node === document.activeElement;
  for (const [target, start, forward, backward, position] of [
    [toolbar, viewer, fit, stage, { x: gap, y: 10 }],
    [viewer, viewer, fit, stage, { x: 2, y: 60 }],
    [fit, fit, original, stage],
    [original, original, close, fit],
    [stage.locator('svg'), stage, fit, close],
    [caption, caption, fit, stage]
  ]) {
    for (const [key, next] of [['Shift+Tab', backward], ['Tab', forward]]) {
      await target.click({ position });
      assert(await start.evaluate(focused), String(target));
      await page.keyboard.press(key);
      assert(await next.evaluate(focused), key + ' from ' + target);
    }
  }
  for (const [key, next] of [['Tab', stage], ['Shift+Tab', original]]) {
    await close.focus();
    await page.keyboard.press(key);
    assert(await next.evaluate(focused));
  }
});

test('Shift+Tab reveals the figure trigger below the sticky header and Escape keeps it visible', async t => {
  const page = await offline(t, { viewport: { width: 390, height: 844 } });
  for (const slug of pages) {
    await page.goto(url(slug));
    await page.evaluate(() => document.fonts.ready);
    const button = page.locator('.lds-figure-open').first();
    await button.focus();
    await page.keyboard.press('Tab');
    const header = page.locator('.lds-page-header');
    const edge = await header.evaluate(node => node.getBoundingClientRect().bottom);
    await button.evaluate((node, edge) => {
      const rect = node.getBoundingClientRect();
      scrollBy(0, rect.top - Math.max(0, edge - rect.height - 1));
    }, edge);
    assert(await button.evaluate((node, edge) =>
      node !== document.activeElement && node.getBoundingClientRect().bottom <= edge, edge), slug);
    const visibleFocus = () => button.evaluate((node, edge) => {
      const { top, bottom } = node.getBoundingClientRect();
      return node === document.activeElement && top > edge && bottom <= innerHeight;
    }, edge);
    await page.keyboard.press('Shift+Tab');
    await page.waitForFunction(({ selector, edge }) => {
      const node = document.querySelector(selector);
      const { top, bottom } = node.getBoundingClientRect();
      return node === document.activeElement && top > edge && bottom <= innerHeight;
    }, { selector: '.lds-figure-open', edge });
    assert(await visibleFocus(), slug);
    const y = await page.evaluate(() => scrollY);
    await page.keyboard.press('Enter');
    await page.getByRole('dialog').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.lds-viewer').waitFor({ state: 'detached' });
    assert(await visibleFocus(), slug);
    assert(Math.abs(await page.evaluate(() => scrollY) - y) <= 1, slug);
  }
});

test('Escape after resize returns focus to a visible trigger clear of the sticky header', async t => {
  const page = await offline(t);
  await page.goto(url('index'));
  await page.evaluate(() => document.fonts.ready);
  const button = page.locator('#figure-wide .lds-figure-open');
  for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, viewport]) {
    await button.evaluate(node => node.scrollIntoView({ block: 'center' }));
    await button.click();
    await page.setViewportSize(size);
    await page.keyboard.press('Escape');
    await page.locator('.lds-viewer').waitFor({ state: 'detached' });
    assert(await button.evaluate(node => {
      const { top, bottom } = node.getBoundingClientRect();
      const header = document.querySelector('.lds-page-header').getBoundingClientRect();
      return node === document.activeElement && top >= Math.max(0, header.bottom) && bottom <= innerHeight;
    }), JSON.stringify(size));
  }
});

for (const action of ['click', 'resize']) {
  test(`Tab returns to fit from a non-scrolling caption after ${action}`, async t => {
    const page = await offline(t);
    await page.goto(url('index'));
    await page.evaluate(() => document.fonts.ready);
    if (action === 'resize') {
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    }
    await page.locator('#figure-wide .lds-figure-open').click();
    const caption = page.locator('.lds-viewer-caption');
    if (action === 'resize') {
      await page.keyboard.press('Shift+Tab');
      assert(await caption.evaluate(node => node === document.activeElement && node.scrollHeight > node.clientHeight));
      await page.setViewportSize({ width: 1440, height: 900 });
    } else {
      await caption.click();
    }
    await page.locator('.lds-viewer-caption[tabindex="-1"]').waitFor();
    assert(await caption.evaluate(node => node === document.activeElement));
    await page.keyboard.press('Tab');
    const fit = page.getByRole('dialog').getByRole('button', { name: '适屏' });
    assert(await fit.evaluate(node => document.hasFocus() && node === document.activeElement));
    await page.keyboard.press('Shift+Tab');
    assert(await page.locator('.lds-viewer-stage').evaluate(node => node === document.activeElement));
  });
}

test('comparison figures inherit only their own or enclosing source', async t => {
  const page = await offline(t);
  const html = await readFile(new URL(url('index')), 'utf8');
  const captionA = '<figcaption>路径 A：一次明确转换，标签直接表达关系。';
  await page.setContent(html.replace(captionA, '<figcaption><p class="lds-figure-caption">路径 A：一次明确转换，标签直接表达关系。</p><details class="lds-figure-alternative"><summary>文字说明与来源</summary><div><p class="lds-figure-source">A-only</p></div></details>'));
  const group = page.locator('#figure-comparison');
  const sources = ['A-only', await group.locator(':scope > figcaption .lds-figure-source').textContent()];
  for (const [index, source] of sources.entries()) {
    const figure = group.locator('.lds-figure').nth(index);
    await figure.locator('.lds-figure-open').click();
    const caption = await figure.locator('figcaption > .lds-figure-caption, figcaption:not(:has(details))').textContent();
    assert.equal(await page.locator('.lds-viewer-caption').textContent(), caption + ' ' + source);
    await page.keyboard.press('Escape');
    await page.locator('.lds-viewer').waitFor({ state: 'detached' });
  }
});

test('a queued close cannot unlock or refocus a newly opened viewer', async t => {
  const page = await offline(t);
  await page.goto(url('index'));
  const buttons = page.locator('#figure-comparison .lds-figure-open');
  await buttons.evaluateAll(async ([a, b]) => {
    a.click();
    const first = document.querySelector('.lds-viewer');
    const closed = new Promise(resolve => first.addEventListener('close', () => resolve(), { once: true }));
    first.close();
    b.click();
    await closed;
  });
  assert(await page.getByRole('dialog').evaluate(node =>
    node.contains(document.activeElement) && getComputedStyle(document.documentElement).overflowY === 'hidden'));
  await page.keyboard.press('Escape');
  await page.locator('.lds-viewer').waitFor({ state: 'detached' });
  assert(await buttons.nth(1).evaluate(node => node === document.activeElement));
  assert.equal(await page.locator('html.lds-viewing').count(), 0);
});

test('touch, local scrolling, rotation, backdrop and repeated opening at 200% text', async t => {
  const page = await offline(t, { hasTouch: true });
  await page.goto(url('index'));
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const button = page.locator('#figure-wide .lds-figure-open');
  await button.tap();
  const stage = page.locator('.lds-viewer-stage');
  assert(await stage.evaluate(node => node.scrollWidth === node.clientWidth && node.scrollHeight === node.clientHeight));
  await page.getByRole('button', { name: '原始尺寸' }).tap();
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(() => document.querySelector('.lds-viewer-stage').scrollLeft > 0);
  await page.setViewportSize({ width: 568, height: 320 });
  await page.getByRole('button', { name: '关闭', exact: true }).tap();
  await stage.waitFor({ state: 'detached' });
  assert(await button.evaluate(node => node === document.activeElement));
  await button.tap();
  assert(await page.getByRole('button', { name: '适屏', pressed: true }).isVisible());
  await page.touchscreen.tap(1, 1);
  await stage.waitFor({ state: 'detached' });
  assert(await button.evaluate(node => node === document.activeElement));
});

test('viewBox-only and fixed SVG work inline or as data images under offline CSP', async t => {
  const page = await offline(t);
  await page.goto(url('index'));
  await page.evaluate(() => {
    const policy = document.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "default-src 'none'; img-src data:";
    document.head.append(policy);
  });
  for (const inline of [true, false]) {
    for (const fixed of [true, false]) {
      await page.evaluate(async ({ inline, fixed }) => {
        const size = fixed ? 'width="1800" height="1200"' : '';
        const xml = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1000" ' + size + '><rect width="120" height="80"/></svg>';
        const image = inline ? new DOMParser().parseFromString(xml, 'image/svg+xml').documentElement : new Image();
        if (!inline) {
          image.src = 'data:image/svg+xml,' + encodeURIComponent(xml);
          await image.decode();
        }
        document.querySelector('.lds-figure-media').replaceChildren(image);
      }, { inline, fixed });
      await page.locator('.lds-figure-open').first().click();
      await page.getByRole('button', { name: '原始尺寸' }).click();
      const stage = page.locator('.lds-viewer-stage');
      assert(await stage.evaluate((node, width) => {
        const rect = node.firstElementChild.getBoundingClientRect();
        return rect.width === width && rect.height === width * 2 / 3 && node.clientWidth < node.scrollWidth
          && node.clientHeight < node.scrollHeight && document.documentElement.scrollWidth <= innerWidth;
      }, fixed ? 1800 : 1500));
      await page.getByRole('button', { name: '适屏' }).click();
      assert(await stage.evaluate(node => node.clientWidth === node.scrollWidth && node.clientHeight === node.scrollHeight));
      await page.keyboard.press('Escape');
      await stage.waitFor({ state: 'detached' });
    }
  }
});

test('no script leaves original images, captions and native alternatives', async t => {
  const page = await offline(t, { javaScriptEnabled: false });
  for (const slug of pages) {
    await page.goto(url(slug));
    assert.equal(await page.locator('.lds-figure-open').count(), 0);
    assert(await page.locator('.lds-figure-media svg').first().isVisible());
    assert(await page.locator('.lds-figure figcaption').first().isVisible());
    const alternative = page.locator('.lds-figure-alternative').first();
    await alternative.locator('summary').click();
    assert(await alternative.evaluate(node => node.open));
  }
});
