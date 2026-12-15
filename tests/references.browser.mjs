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
    for (const visible of [open, !open]) {
      if (visible === open) {
        const typography = await page.evaluate(() => {
          const css = selector => getComputedStyle(document.querySelector(selector));
          return ['#introduction header > p:last-child', '.lds-handout p', '.lds-figure-caption', '#mechanism code, main pre code', 'h1', '#experiment select', '#mechanism > p']
            .map(selector => {
              const style = css(selector);
              return [parseFloat(style.fontSize), parseFloat(style.lineHeight)];
            });
        });
        assert.deepEqual(typography.slice(0, 4).map(([size]) => size), [15, width < 768 ? 17 : 18, 15, 15]);
        assert.equal(typography[0][1], 27.75);
        assert.equal(typography[1][1], width < 768 ? 31.45 : 33.3);
        assert(typography[4][0] >= 28 && typography[4][0] <= 34);
        assert.equal(typography[5][0], 16);
        assert.deepEqual(typography[6], [17, 31.45]);
        const visual = await page.evaluate(() => {
          const style = selector => getComputedStyle(document.querySelector(selector));
          const guide = style('.lds-guide'), takeaway = style('.lds-takeaway'), figure = style('.lds-figure');
          const decision = style('.lds-diagram-decision > rect');
          const label = document.querySelector('.lds-takeaway-label');
          const key = document.querySelector('.lds-takeaway strong');
          const explanation = key.parentElement;
          return {
            page: style('body').backgroundColor, heading: style('h1').color,
            introMargin: style('.lds-intro').marginTop,
            guide: [guide.borderLeftColor, guide.borderLeftWidth, guide.paddingLeft, guide.marginTop],
            takeaway: [takeaway.backgroundColor, takeaway.borderLeftColor, takeaway.paddingTop],
            label: [label.tagName, getComputedStyle(label).color, getComputedStyle(label).fontSize, getComputedStyle(label).fontWeight],
            key: [getComputedStyle(key).color, getComputedStyle(key).fontSize, getComputedStyle(key).fontWeight],
            explanation: [explanation.tagName, getComputedStyle(explanation).color, getComputedStyle(explanation).fontSize, getComputedStyle(explanation).fontWeight, [...explanation.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0)],
            figure: [figure.borderTopColor, figure.paddingTop, figure.marginTop],
            figureNumberMargin: style('.lds-figure-number').marginBottom,
            figureCaptionMargin: style('.lds-figure > figcaption').marginTop,
            decision: [decision.fill, decision.stroke, style('.lds-diagram-decision text').fill],
            caption: [style('.lds-figure-caption').color, style('.lds-figure-caption').textAlign],
            alternative: [style('.lds-figure-alternative').lineHeight, style('.lds-figure-alternative summary').textAlign],
          };
        });
        assert.deepEqual(visual, {
          page: 'rgb(252, 252, 253)', heading: 'rgb(32, 36, 43)',
          introMargin: width <= 600 ? '26px' : '48px',
          guide: ['rgb(166, 180, 229)', '2px', '18px', '24px'],
          takeaway: ['rgb(239, 243, 252)', 'rgb(83, 107, 189)', width <= 600 ? '14px' : '15px'],
          label: ['P', 'rgb(59, 81, 158)', '14px', '650'],
          key: ['rgb(36, 55, 103)', '17px', '650'],
          explanation: ['P', 'rgb(55, 59, 66)', '17px', '400', true],
          figure: ['rgb(223, 227, 235)', '22px', '36px'],
          figureNumberMargin: '8px',
          figureCaptionMargin: '0px',
          decision: ['rgb(238, 242, 255)', 'rgb(82, 104, 177)', 'rgb(59, 81, 160)'],
          caption: ['rgb(71, 83, 107)', width <= 600 ? 'start' : 'center'],
          alternative: ['25.2px', 'center'],
        });
      }
      assert.equal(await directory.isVisible(), visible, `${slug}: ${width}px directory`);
      assert(await reflows(page), `${slug}: ${width}px page overflow`);
      const geometry = await page.locator('main .lds-reading, main .lds-handout, main .lds-wide, main .lds-workbench').evaluateAll(items =>
        items.map(item => {
          const { left, right } = item.getBoundingClientRect();
          return { center: (left + right) / 2, expected: document.documentElement.clientWidth / 2 };
        }));
      assert(geometry.length >= 4 && geometry.every(({ center, expected }) => Math.abs(center - expected) <= 1), `${slug}: ${width}px shared axis`);
      if ([1440, 320].includes(width)) await capture(page, slug, `${width}-${visible ? 'open' : 'closed'}`);
      if (visible === open) await summary.press('Space');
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
    assert(await summary.evaluate(el => el.parentElement.getBoundingClientRect().bottom
      <= document.querySelector('main').getBoundingClientRect().top));
    assert.equal(await page.locator('.lds-page-header').evaluate(el => getComputedStyle(el).position), 'static');
    if (!(await directory.isVisible())) await summary.press('Space');
    await directory.locator('a[href="#experiment"]').press('Enter');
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

  await summary.press('Enter');
  const experimentLink = directory.locator('a[href="#experiment"]');
  await experimentLink.press('Enter');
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
    const metrics = page.getByRole('term').filter({ hasText: /^剩余输入$/ });
    assert.equal(await metrics.locator('xpath=following-sibling::dd[1]').innerText(), '0', 'an admitted request is no longer incoming');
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
    await prediction.selectOption({ index: 1 });
    await scenario.selectOption({ index });
    assert.match(await status.innerText(), /参数已变化/);
    assert.equal(await prediction.inputValue(), '');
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
      if (!await toc.evaluate(el => el.open)) await toc.locator('summary').press('Enter');
      assert.equal(await toc.evaluate(el => getComputedStyle(el).position === 'sticky'), sticky, label);
      assert(await reflows(page), label);
      if (!sticky) {
        assert(await toc.evaluate(el => el.getBoundingClientRect().bottom <= document.querySelector('main').getBoundingClientRect().top), label);
        if (width >= 1200) assert.equal((await page.locator('#experiment').boundingBox()).width, 1120);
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
