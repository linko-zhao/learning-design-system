import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const widths = [2560, 1920, 1440, 1280, 768, 767, 601, 600, 390, 320];
const references = ['infrastructure', 'agent-runtime'];
const urlFor = slug => new URL(`../showcase/${slug}.html`, import.meta.url).href;
const reflows = page => page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth);

async function capture(page, slug, state) {
  if (process.env.REFERENCE_UPDATE_ARTIFACTS === '1') await page.screenshot({
    path: fileURLToPath(new URL(`../docs/audit/screenshots/reference-${slug}-${state}.png`, import.meta.url)),
  });
}

async function assertP1Reading(page, width) {
  const compact = width <= 700;
  const result = await page.evaluate(() => {
    const style = selector => getComputedStyle(document.querySelector(selector));
    const number = getComputedStyle(document.querySelector('#introduction-title'), '::before');
    return {
      body: parseFloat(style('#introduction').fontSize),
      h1: parseFloat(style('#page-title').fontSize),
      h2: parseFloat(style('#introduction-title').fontSize),
      number: parseFloat(number.fontSize),
      numberColor: number.color,
      guideColor: style('.lds-guide').borderInlineStartColor,
      takeaway: style('.lds-takeaway').backgroundColor,
      mediaBackground: style('.lds-figure-media').backgroundColor,
      mediaBorder: style('.lds-figure-media').borderColor,
      mediaPadding: parseFloat(style('.lds-figure-media').paddingTop),
      captionAlign: style('.lds-figure-caption').textAlign,
    };
  });
  assert.equal(result.body, 17);
  assert.equal(result.h1, compact ? 28 : 36);
  assert(Math.abs(result.h2 - (compact ? 21.6 : 26)) <= 0.01);
  assert(Math.abs(result.number - (compact ? 14 : 15.36)) <= 0.01);
  assert.equal(result.numberColor, 'rgb(64, 87, 167)');
  assert.equal(result.guideColor, 'rgb(64, 87, 167)');
  assert.equal(result.takeaway, 'rgb(240, 243, 252)');
  assert.equal(result.mediaBackground, 'rgb(255, 255, 255)');
  assert.equal(result.mediaBorder, 'rgb(226, 230, 239)');
  assert.equal(result.mediaPadding, compact ? 14 : 24);
  assert.equal(result.captionAlign, compact ? 'start' : 'center');
}

for (const slug of references) test(`${slug}: offline reference reading and experiment`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const url = urlFor(slug);
  const page = await browser.newPage({ offline: true });
  page.setDefaultTimeout(4000);
  await page.goto(new URL('../showcase/index.html', import.meta.url).href);
  await page.locator(`a[href="${slug}.html"]`).press('Enter');
  await page.waitForURL(url);
  const errors = [], network = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (request.url().split('#')[0] !== url) network.push(request.url()); });
  const summary = page.locator('.lds-toc summary');
  const directory = page.locator('.lds-toc').getByRole('navigation');
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url);
    const open = width >= 1200;
    for (const visible of open ? [true, false] : [false]) {
      assert.equal(await directory.isVisible(), visible, `${slug}: ${width}px directory`);
      assert.equal(await page.locator('.lds-compact-nav').isVisible(), !open, `${slug}: ${width}px compact navigation`);
      assert(await reflows(page), `${slug}: ${width}px page overflow`);
      if ([1440, 320].includes(width)) await assertP1Reading(page, width);
      const geometry = await page.locator('main .lds-reading, main .lds-handout, main .lds-wide, main .lds-workbench').evaluateAll(items =>
        items.map(item => {
          const { left, right } = item.getBoundingClientRect();
          return { center: (left + right) / 2, expected: document.documentElement.clientWidth / 2 };
        }));
      assert(geometry.length >= 4 && geometry.every(({ center, expected }) => Math.abs(center - expected) <= 1), `${slug}: ${width}px shared axis`);
      if ([1440, 320].includes(width)) await capture(page, slug, `${width}-${visible ? 'open' : 'closed'}`);
      if (open && visible) await summary.press('Space');
    }
  }

  for (const width of [2560, 1920, 1440, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url);
    const gap = () => page.locator('.lds-toc').evaluate(toc => {
      const rail = toc.getBoundingClientRect();
      return Math.min(...['#introduction', '#experiment'].map(selector => document.querySelector(selector).getBoundingClientRect())
        .filter(rect => rect.top < rail.bottom && rect.bottom > rail.top)
        .map(rect => rect.left - rail.right));
    });
    assert(Math.abs(await gap() - 40) <= 1, `${width}px: directory beside Reading`);
    await directory.locator('a[href="#experiment"]').press('Enter');
    await page.waitForFunction(() => document.activeElement.id === 'experiment');
    await page.waitForFunction(() => {
      const block = document.querySelector('#experiment').getBoundingClientRect();
      const rail = document.querySelector('.lds-toc').getBoundingClientRect();
      return block.top < rail.bottom && block.bottom > rail.top && block.left - rail.right >= 39;
    });
    assert.equal((await page.locator('#experiment').boundingBox()).width, 696);
    await summary.press('Escape');
    assert(await summary.evaluate(el => document.activeElement === el && el.matches(':focus-visible')));
    assert(!(await directory.isVisible()));
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForFunction(() => {
      const rail = document.querySelector('.lds-toc').getBoundingClientRect();
      return Math.abs(document.querySelector('#introduction').getBoundingClientRect().left - rail.right - 40) <= 1;
    });
  }
  for (const width of widths) {
    await page.setViewportSize({ width, height: 480 });
    await page.goto(url);
    assert.equal(await page.locator('.lds-page-header').evaluate(el => getComputedStyle(el).position), 'static');
    if (width < 1200) {
      assert(!(await page.locator('.lds-toc').isVisible()));
      await page.locator('.lds-compact-nav').focus();
      await page.locator('.lds-compact-nav').selectOption('experiment');
    } else {
      assert(await summary.evaluate(el => el.parentElement.getBoundingClientRect().bottom
        <= document.querySelector('main').getBoundingClientRect().top));
      if (!(await directory.isVisible())) await summary.press('Space');
      await directory.locator('a[href="#experiment"]').press('Enter');
    }
    await page.waitForFunction(() => document.activeElement.id === 'experiment');
    assert(await reflows(page));
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${url}#experiment`);
  const activeFragment = () => {
    const top = document.getElementById('experiment').getBoundingClientRect().top;
    const bottom = document.querySelector('.lds-page-header').getBoundingClientRect().bottom;
    return Math.abs(top - bottom - 16) <= 1
      && document.querySelector('.lds-toc [aria-current="location"]')?.hash === '#experiment';
  };
  for (const width of [1440, 1280, 1199, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForFunction(activeFragment, null, { timeout: 2000 });
  }
  // Exercise a reader scroll and the page-shell's reflow signal in the same turn.
  await page.evaluate(() => {
    window.scrollBy(0, -700);
    window.dispatchEvent(new Event('resize'));
  });
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current="location"]')?.hash !== '#experiment', null, { timeout: 2000 });
  await page.setViewportSize({ width: 390, height: 900 });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const distance = await page.locator('#experiment').evaluate(target =>
    Math.abs(target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginBlockStart)));
  assert(distance > 16, 'resizing must not reclaim a stale fragment');
  assert.notEqual(await page.locator('.lds-toc [aria-current="location"]').getAttribute('href'), '#experiment');
  assert.equal(new URL(page.url()).hash, '#experiment');

  await page.locator('.lds-compact-nav').focus();
  await page.locator('.lds-compact-nav').selectOption('experiment');
  await page.waitForFunction(() => document.activeElement.id === 'experiment');
  await page.waitForFunction(activeFragment);
  assert(!(await directory.isVisible()), 'narrow directory must close after navigation');
  assert(await page.locator('#experiment').evaluate(heading => heading.matches(':focus-visible') && getComputedStyle(heading).outlineStyle !== 'none'));

  const status = page.locator('[data-workbench-status]');
  const next = page.getByRole('button', { name: '下一步', exact: true });
  const previous = page.getByRole('button', { name: '上一步', exact: true });
  const play = page.locator('button[data-workbench-play]');
  const reset = page.getByRole('button', { name: '复位', exact: true });
  const scenario = page.locator('[data-workbench-parameters]').getByRole('combobox').first();
  const prediction = page.locator('[data-workbench-predictions]').getByRole('combobox');
  assert.match(await status.innerText(), /初始/);
  assert(await previous.isDisabled());
  await prediction.selectOption({ index: 1 });
  await next.press('Enter');
  assert.match(await status.innerText(), /等待/);
  if (slug === 'infrastructure') {
    assert.equal(await page.locator('#queue-workbench .lds-workbench-flow-part').first().locator('.lds-workbench-node').innerText(), '–', 'an admitted request is no longer incoming');
  }
  assert(await prediction.inputValue());
  await previous.press('Enter');
  assert.match(await status.innerText(), /初始/);
  await play.press('Enter');
  assert.match(await status.innerText(), /执行中/);
  await play.press('Enter');
  assert.match(await status.innerText(), /已暂停/);
  await reset.press('Enter');
  assert.match(await status.innerText(), /初始/);
  assert.equal(await prediction.inputValue(), '');
  await next.press('Enter');
  await next.press('Enter');
  assert.match(await status.innerText(), /成功/);
  assert(await next.isDisabled());
  for (const [index, state] of [[1, /失败/], [2, /空数据/], [3, /未知/]]) {
    await scenario.selectOption({ index });
    assert.match(await status.innerText(), /参数已变化/);
    assert.equal(await prediction.inputValue(), '');
    await prediction.selectOption({ index: 1 });
    await next.press('Enter');
    assert.match(await status.innerText(), state);
  }

  await page.setViewportSize({ width: 320, height: 900 });
  const figure = page.locator('main .lds-figure').first();
  assert(await figure.getByRole('img').isVisible());
  await figure.scrollIntoViewIfNeeded();
  assert.equal(await figure.getByRole('region').count(), 0);
  assert(await figure.locator('.lds-figure-media').evaluate(media => media.scrollWidth <= media.clientWidth));
  const trigger = figure.getByRole('button', { name: /^放大查看 / });
  const caption = figure.locator('.lds-figure-caption');
  const source = figure.locator('.lds-figure-source');
  const alternative = figure.getByText('文字说明与来源', { exact: true });
  assert(await figure.evaluate(node => {
    const title = node.querySelector('h3').getBoundingClientRect();
    const button = node.querySelector('header button').getBoundingClientRect();
    const caption = document.getElementById(node.getAttribute('aria-describedby'));
    return button.width >= 44 && button.height >= 44 && title.right <= button.left
      && button.top <= title.bottom && caption.closest('figcaption') === node.lastElementChild
      && caption.getBoundingClientRect().bottom <= node.querySelector('summary').getBoundingClientRect().top;
  }));
  assert(!await source.isVisible());
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog');
  const viewerText = await dialog.locator('.lds-viewer-caption').textContent();
  assert(viewerText.includes(await caption.textContent()) && viewerText.includes(await source.textContent()));
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert(await trigger.evaluate(node => node === document.activeElement && node.matches(':focus-visible')));
  await alternative.press('Enter');
  assert(await source.isVisible());
  await alternative.press('Enter');
  assert(!await source.isVisible());
  await capture(page, slug, '320-figure');
  const selection = await scenario.inputValue();
  await reset.press('Enter');
  assert.equal(await scenario.inputValue(), selection);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 900 });
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await page.waitForFunction(() => document.querySelector('button[data-workbench-play]').disabled, null, { timeout: 2000 });
  assert(await next.isEnabled());
  await next.press('Enter');
  assert.match(await status.innerText(), /未知/);
  await capture(page, slug, '320-text200-unknown');
  assert(await figure.getByRole('img').isVisible());
  await figure.locator('.lds-figure-number').evaluate(node => {
    node.textContent = '图 1 · 带有很长说明的研究问题编号 / 压力布局';
  });
  assert(await figure.evaluate(node => {
    const number = node.querySelector('.lds-figure-number').getBoundingClientRect();
    const title = node.querySelector('h3').getBoundingClientRect();
    const button = node.querySelector('header button').getBoundingClientRect();
    return number.right <= title.left && title.right <= button.left && button.right <= innerWidth && title.width > 0;
  }));
  await alternative.press('Enter');
  assert(await figure.locator('details').evaluate(details => details.open));
  const disclosures = page.locator('details.lds-source, details.lds-answer');
  assert(await disclosures.count() >= 2);
  for (const disclosure of await disclosures.all()) {
    assert(!(await disclosure.evaluate(details => details.open)));
    await disclosure.locator('summary').press('Enter');
    assert(await disclosure.evaluate(details => details.open));
    assert(await reflows(page));
  }
  assert(await page.locator('article.lds-handout').isVisible());
  assert(await reflows(page));
  assert.deepEqual(network, []);
  assert.deepEqual(errors, []);

  const staticPage = await browser.newPage({ offline: true, javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  await staticPage.goto(url);
  assert(await staticPage.getByRole('heading', { level: 1 }).isVisible());
  assert(await staticPage.locator('article.lds-handout').isVisible());
  await capture(staticPage, slug, '320-open');
  await staticPage.locator('.lds-toc summary').press('Space');
  await capture(staticPage, slug, '320-closed');
  const answer = staticPage.locator('.lds-answer summary').first();
  await answer.press('Enter');
  assert(await answer.locator('..').evaluate(details => details.open));
  assert.match(await staticPage.locator('noscript').innerText(), /JavaScript/);
  assert(await staticPage.getByRole('button', { name: '下一步', exact: true }).isDisabled());
  assert(await reflows(staticPage));
});

for (const slug of references) test(`${slug}: directory stays beside Reading through both scroll directions`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({ offline: true, javaScriptEnabled });
    for (const [width, height] of [[2560, 1440], [1920, 1080], [1440, 900], [1280, 720],
      [1201, 641], [1200, 641], [1199, 641], [1440, 640], [1440, 639], [768, 1024], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height });
      await page.goto(urlFor(slug));
      const sticky = width >= 1200 && height > 640;
      const label = `${width}×${height} scripting=${javaScriptEnabled}`;
      const toc = page.locator('.lds-toc');
      const compact = javaScriptEnabled && width < 1200;
      assert.equal(await page.locator('.lds-compact-nav').isVisible(), compact, label);
      assert.equal(await toc.isVisible(), !compact, label);
      assert(await reflows(page), label);
      if (compact) continue;
      if (!await toc.evaluate(el => el.open)) await toc.locator('summary').press('Enter');
      assert.equal(await toc.evaluate(el => getComputedStyle(el).position === 'sticky'), sticky, label);
      if (!sticky) {
        assert(await toc.evaluate(el => el.getBoundingClientRect().bottom <= document.querySelector('main').getBoundingClientRect().top), label);
        continue;
      }
      const supplements = 'main :is(.lds-workbench-matrix, .lds-answer, .lds-source)';
      if (!javaScriptEnabled) {
        const initial = await toc.boundingBox();
        const targets = await page.locator(`#experiment, ${supplements}, #review`).all();
        for (const target of [...targets, page.locator('#introduction')]) {
          await target.evaluate(el => el.scrollIntoView());
          const rail = await toc.boundingBox();
          const block = await target.boundingBox();
          const gap = block.x - rail.x - rail.width;
          assert(Math.abs(rail.x - initial.x) <= 1 && gap >= 39, label);
          if (await target.evaluate(el => el.matches('.lds-section'))) assert(Math.abs(gap - 40) <= 1, label);
        }
        continue;
      }
      const frames = await toc.evaluate(async (el, supplements) => {
        await document.fonts.ready;
        const blocks = [...document.querySelectorAll('main :is(.lds-reading, .lds-wide, .lds-workbench, .lds-figure)')];
        const data = [];
        const extras = [...document.querySelectorAll(supplements)];
        const end = document.documentElement.scrollHeight - innerHeight;
        for (let i = 0; i <= 32; i++) {
          scrollTo(0, end * (1 - Math.abs(i - 16) / 16));
          await new Promise(requestAnimationFrame);
          const rail = el.getBoundingClientRect();
          const rects = blocks.map(block => block.getBoundingClientRect());
          const extraRects = extras.map(block => block.getBoundingClientRect());
          data.push({
            left: rail.left,
            gap: Math.min(...[...rects, ...extraRects].map(rect => rect.left - rail.right)),
            deviation: Math.max(...rects.map(rect => Math.abs((rect.left + rect.right - document.documentElement.clientWidth) / 2))),
          });
        }
        return data;
      }, supplements);
      const lefts = frames.map(frame => frame.left);
      assert(Math.max(...lefts) - Math.min(...lefts) <= 1, label);
      assert(frames.every(frame => frame.deviation <= 1 && Math.abs(frame.gap - 40) <= 1), label);
    }
    await page.close();
  }
});

for (const slug of references) test(`${slug}: experiment navigation reveals the canvas and controls`, async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [width, height] of [[1366, 768], [390, 844]]) {
    const page = await browser.newPage({ offline: true, viewport: { width, height } });
    await page.goto(urlFor(slug));
    if (width < 1200) {
      const lab = page.locator('.lds-header-lab');
      assert(await lab.evaluate(el => el.getBoundingClientRect().height >= 44));
      await lab.press('Enter');
    } else {
      await page.locator('.lds-toc a[href="#experiment"]').press('Enter');
    }
    await page.waitForFunction(() => location.hash === '#experiment');
    for (const selector of ['.lds-workbench-flow[data-workbench-canvas]', '.lds-workbench-controls']) {
      assert(await page.locator(selector).evaluate(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.top >= document.querySelector('.lds-page-header').getBoundingClientRect().bottom && rect.bottom <= innerHeight;
      }), `${slug}: ${width}px ${selector} is in the first screen after navigation`);
    }
    await page.close();
  }
  const staticPage = await browser.newPage({ offline: true, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await staticPage.goto(urlFor(slug));
  await staticPage.locator('.lds-header-lab').press('Enter');
  assert.equal(new URL(staticPage.url()).hash, '#experiment');
});
