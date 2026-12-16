import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

async function current(page, hash) {
  await page.waitForFunction(expected => {
    const links = document.querySelectorAll('.lds-toc [aria-current="location"]');
    return links.length === 1 && links[0].hash === expected;
  }, hash);
}

async function linkMetrics(link) {
  return link.evaluate(a => {
    const style = getComputedStyle(a);
    const text = document.createRange();
    text.selectNodeContents(a);
    return {
      textLeft: text.getClientRects()[0].left - a.getBoundingClientRect().left,
      width: a.offsetWidth,
      height: a.offsetHeight,
      border: style.borderInlineStartWidth,
      borderColor: style.borderInlineStartColor,
      color: style.color,
      paddingLeft: style.paddingLeft,
      paddingRight: style.paddingRight,
      background: style.backgroundColor,
      weight: Number(style.fontWeight),
      size: style.fontSize,
      decoration: style.textDecorationLine,
      wraps: text.getClientRects().length > 1,
      fits: a.scrollWidth === a.clientWidth && a.scrollHeight === a.clientHeight,
    };
  });
}

async function checkFocus(item) {
  const result = await item.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const toc = element.closest('.lds-toc').getBoundingClientRect();
    const header = document.querySelector('.lds-page-header').getBoundingClientRect();
    return { focused: element.matches(':focus-visible'), top: rect.top, bottom: rect.bottom, min: Math.max(header.bottom, toc.top), max: Math.min(innerHeight, toc.bottom) };
  });
  // Native scrolling rounds to whole CSS pixels.
  assert(result.focused && result.top >= result.min - 0.5 && result.bottom <= result.max + 0.5, `Expected visible keyboard focus on ${item}: ${JSON.stringify(result)}`);
}

async function traverse(page, items, key) {
  for (const item of items) {
    await page.keyboard.press(key);
    await checkFocus(item);
  }
}

test('no-script inline TOC keeps forward and reverse keyboard focus clear of the sticky header', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, javaScriptEnabled: false, viewport: { width: 768, height: 1024 } });
  await page.goto(new URL('../showcase/index.html', import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  const summary = page.locator('.lds-toc summary');
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    if (await summary.evaluate(element => element === document.activeElement)) break;
  }
  await checkFocus(summary);
  if (!await page.locator('.lds-toc').evaluate(element => element.open)) await page.keyboard.press('Enter');
  const links = await page.locator('.lds-toc a').all();
  assert(links.length >= 11);
  await traverse(page, links, 'Tab');
  await traverse(page, [summary, ...links.slice(0, -1)].reverse(), 'Shift+Tab');
});

for (const slug of ['agent-runtime', 'infrastructure']) test(`${slug}: continuous TOC rail and keyboard navigation`, async t => {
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
  const initial = await linkMetrics(link);
  assert(initial.fits && initial.wraps && initial.height >= 44);
  assert.equal(initial.decoration, 'none');
  assert.equal(initial.size, '15px');
  assert.equal(initial.background, 'rgba(0, 0, 0, 0)');
  assert.equal(initial.border, '1px');
  assert.equal(initial.borderColor, 'rgb(223, 227, 235)');
  assert.equal(initial.color, 'rgb(89, 97, 115)');
  assert.equal(initial.paddingLeft, '16px');
  assert.equal(initial.paddingRight, '12px');
  await link.hover();
  assert.deepEqual(await linkMetrics(link), { ...initial, background: 'rgb(242, 244, 250)' });
  await link.click();
  await page.waitForFunction(() => document.activeElement.id === 'mechanism');
  await current(page, '#mechanism');
  const active = await linkMetrics(link);
  assert.equal(active.textLeft, initial.textLeft);
  assert.equal(active.width, initial.width);
  assert.equal(active.border, '2px');
  assert.equal(active.borderColor, 'rgb(64, 87, 167)');
  assert.equal(active.color, 'rgb(64, 87, 167)');
  assert.equal(active.paddingLeft, '15px');
  assert.equal(active.paddingRight, '12px');
  assert.equal(active.weight, 650);
  assert(active.weight > initial.weight && active.fits);
  await link.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await checkFocus(link);
  assert(await link.evaluate(a => a.ariaCurrent === 'location' && getComputedStyle(a).outlineStyle === 'solid'));
  await page.mouse.move(0, 0);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await current(page, '#review');
  await page.evaluate(() => scrollTo(0, 0));
  await current(page, '#introduction');
  assert.deepEqual(await linkMetrics(link), initial);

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
  const items = await links.all();
  await traverse(page, items, 'Tab');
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
  await traverse(page, [summary, ...items.slice(0, -1)].reverse(), 'Shift+Tab');
  assert.equal(await page.evaluate(() => scrollY), startY);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  assert(await summary.evaluate(s => s === document.activeElement && !s.parentElement.open));

  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const compact = page.locator('.lds-compact-nav');
  assert(await compact.isVisible());
  assert(await compact.evaluate(el => el === document.activeElement));
  assert(!(await toc.isVisible()));
  await compact.selectOption('mechanism');
  await current(page, '#mechanism');
  await page.waitForFunction(() => document.activeElement.id === 'mechanism');
  assert.equal(new URL(page.url()).hash, '#mechanism');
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


for (const slug of ['index', 'agent-runtime', 'infrastructure']) test(`${slug}: compact navigation and no-script fallback`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const url = new URL(`../showcase/${slug}.html`, import.meta.url).href;
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({ offline: true, javaScriptEnabled });
    for (const width of [1199, 1200, 1201, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(url);
      const toc = page.locator('.lds-toc');
      const select = page.locator('.lds-compact-nav');
      const compact = javaScriptEnabled && width < 1200;
      assert.equal(await select.isVisible(), compact);
      assert.equal(await toc.isVisible(), !compact);
      assert.equal(await page.locator('.lds-header-lab').isVisible(), slug !== 'index' && width < 1200);
      assert(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
      if (compact) {
        assert.equal(await select.getAttribute('aria-label'), '章节定位');
        assert(await select.isEnabled());
        assert(await select.evaluate(el => el.getBoundingClientRect().width >= 44 && el.getBoundingClientRect().height >= 44));
        const id = await toc.locator('a[href^="#"]').nth(1).evaluate(a => a.hash.slice(1));
        await select.focus();
        await select.selectOption(id);
        await current(page, `#${id}`);
        await page.waitForFunction(expected => document.activeElement.id === expected, id);
        assert.equal(await select.inputValue(), '');
        assert.match(await select.getAttribute('title'), /当前章节：/);
        await page.evaluate(() => scrollBy(0, 100));
        await select.selectOption(id);
        await page.waitForFunction(expected => Math.abs(document.getElementById(expected).getBoundingClientRect().top - parseFloat(getComputedStyle(document.getElementById(expected)).scrollMarginTop)) <= 1, id);
        assert.equal(await select.inputValue(), '');
        await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForFunction(() => {
          const select = document.querySelector('.lds-compact-nav');
          const id = document.querySelector('.lds-toc [aria-current]')?.hash.slice(1);
          const option = [...select.options].find(option => option.value === id);
          return option && select.title === `当前章节：${option.textContent}`;
        });
      } else if (!javaScriptEnabled && width < 1200) {
        assert(await select.isDisabled());
        if (!await toc.evaluate(element => element.open)) await toc.locator('summary').press('Enter');
        await toc.locator('a[href^="#"]').nth(1).press('Enter');
        assert(new URL(page.url()).hash);
      }
    }
    if (javaScriptEnabled) {
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto(url);
      await page.addStyleTag({ content: 'html { font-size: 200%; }' });
      assert(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
      assert(await page.locator('.lds-compact-nav').isVisible());
    }
    await page.close();
  }
});