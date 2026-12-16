import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const url = new URL('../showcase/index.html', import.meta.url).href;
const widths = [2560, 1920, 1440, 1280, 768, 390, 320];
const update = process.env.SHOWCASE_UPDATE_ARTIFACTS === '1';
let browser;
let page;

before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage({ offline: true });
});
after(async () => { await browser?.close(); });

async function open(width, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto(url);
}

async function capture(locator, state) {
  if (update) await locator.screenshot({
    path: fileURLToPath(new URL(`../docs/audit/screenshots/showcase-${state}.png`, import.meta.url)),
    style: '.lds-skip-link:not(:focus) { visibility: hidden; }',
  });
}

async function assertReflow(tab) {
  assert(await tab.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'page must not scroll horizontally');
}

test('Foundations tokens reach rendered text and background', async () => {
  await open(390);
  const colors = await page.locator('body').evaluate(element => {
    const { backgroundColor, color } = getComputedStyle(element);
    return [backgroundColor, color];
  });
  assert.deepEqual(colors, ['rgb(250, 250, 250)', 'rgb(55, 59, 66)']);
});

test('choice controls center on the first label line', async () => {
  for (const width of [1440, 390]) {
    await open(width);
    const choices = page.locator('.choice-demo .lds-choice');
    for (let index = 0; index < await choices.count(); index++) {
      const geometry = await choices.nth(index).evaluate(label => {
        const input = label.querySelector('input');
        const span = label.querySelector('span');
        const range = document.createRange();
        range.selectNodeContents(span);
        const inputRect = input.getBoundingClientRect();
        const firstLine = range.getClientRects()[0];
        return {
          controlCenter: (inputRect.top + inputRect.bottom) / 2,
          textCenter: (firstLine.top + firstLine.bottom) / 2,
          lineCount: range.getClientRects().length,
        };
      });
      assert(Math.abs(geometry.controlCenter - geometry.textCenter) <= 1, `${width}px choice ${index}: ${JSON.stringify(geometry)}`);
      if (width === 390 && index === 0) assert(geometry.lineCount > 1, 'mobile checkbox label must wrap');
    }
  }
});

test('buttons and input expose a recoverable empty submission at 320px and 200% text', async () => {
  await open(320, 600);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const section = page.getByRole('region', { name: '基础 UI 控件' });
  const title = section.getByRole('textbox', { name: '笔记标题', exact: true });
  const submit = section.getByRole('button', { name: '检查标题', exact: true });
  const icon = section.getByRole('button', { name: '用图标按钮检查标题' });
  const feedback = section.getByRole('form').getByRole('status');
  try {
    const scope = section.getByRole('combobox', { name: '复习范围', exact: true });
    await scope.selectOption({ label: '包含一个很长选项标签的完整复习范围' });
    assert(await section.getByText('完整当前选项：包含一个很长选项标签的完整复习范围').isVisible());
    await title.focus();
    await page.keyboard.press('Tab');
    assert(await submit.evaluate(element => element === document.activeElement && element.matches(':focus-visible') && getComputedStyle(element).outlineStyle === 'solid'));
    await page.keyboard.press('Enter');
    assert.equal(await title.getAttribute('aria-invalid'), 'true');
    assert(await title.evaluate(element => element === document.activeElement));
    assert.match(await feedback.innerText(), /输入笔记标题/);
    await assertReflow(page);
    await capture(section, 'controls-error-320-text200');

    await title.fill('   ');
    await submit.press('Enter');
    assert.equal(await title.getAttribute('aria-invalid'), 'true', 'whitespace is not a title');

    await title.fill('example_' + 'long_identifier_'.repeat(12));
    for (const name of ['正在保存', '正在添加笔记']) {
      const loading = section.getByRole('button', { name });
      await loading.click({ force: true });
      for (const key of ['Enter', 'Space']) await loading.press(key);
      assert.equal(await feedback.innerText(), '尚未检查标题', `${name}: loading must not submit`);
      assert.equal(await loading.evaluate(element => getComputedStyle(element).transitionDuration), '0s');
      assert.equal(await loading.locator('span').evaluate(element => getComputedStyle(element).animationName), 'none');
    }
    await icon.press('Space');
    assert.equal(await title.getAttribute('aria-invalid'), null);
    assert.match(await feedback.innerText(), /标题有效/);
    assert(await section.getByRole('button', { name: '暂不可保存' }).isDisabled());
    const checkbox = section.getByRole('checkbox', { name: /包含课堂笔记/ });
    await checkbox.press('Space');
    assert(!(await checkbox.isChecked()));
    for (const [first, second] of [['按节复习', '按章复习'], ['连续阅读', /包含长标签的大纲视图/]]) {
      await section.getByRole('radio', { name: first }).press('ArrowRight');
      assert(await section.getByRole('radio', { name: second }).isChecked());
    }
    await assertReflow(page);
  } finally {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});

test('the native directory does not shift the four container axes in either state', async () => {
  for (const width of widths.filter(width => width >= 1200)) {
    await open(width);
    const summary = page.locator('.lds-toc summary');
    const nav = page.getByRole('navigation', { name: 'Showcase 章节' });
    const initiallyOpen = width >= 1200;
    for (const open of [initiallyOpen, !initiallyOpen]) {
      assert.equal(await nav.isVisible(), open, `${width}px: directory state`);
      await assertReflow(page);
      const geometry = await page.locator('.layout-demo > div').evaluateAll(containers => containers.map(element => {
        const { left, right } = element.getBoundingClientRect();
        return { left, center: (left + right) / 2, viewportCenter: document.documentElement.clientWidth / 2 };
      }));
      assert.equal(geometry.length, 4);
      assert(geometry.every(({ center, viewportCenter }) => Math.abs(center - viewportCenter) <= 1), `${width}px: each container must stay centered`);
      if (width === 1440) await capture(page.locator('.lds-toc'), `directory-${width}-${open ? 'open' : 'closed'}`);
      if (open === initiallyOpen) await summary.press('Space');
    }
    if (initiallyOpen) {
      await page.locator('#diagrams').evaluate(block => block.scrollIntoView({ block: 'center' }));
      await page.waitForFunction(() => {
        const wide = document.querySelector('#diagrams').getBoundingClientRect();
        const rail = document.querySelector('.lds-toc').getBoundingClientRect();
        return wide.top < rail.bottom && wide.bottom > rail.top && wide.left - rail.right >= 39;
      });
      assert.equal((await page.locator('#diagrams').boundingBox()).width, 696);
      await page.setViewportSize({ width, height: 640 });
      assert.equal((await page.locator('#diagrams').boundingBox()).width, 1120, 'flow directory allows full Wide width');
    }
  }
});

test('the no-script native directory stays centered at 320px in both states', async () => {
  const mobile = await browser.newPage({ offline: true, javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  try {
    await mobile.goto(url);
    const toc = mobile.locator('.lds-toc');
    const summary = toc.locator('summary');
    const nav = toc.getByRole('navigation', { name: 'Showcase 章节' });
    for (const open of [true, false]) {
      assert.equal(await nav.isVisible(), open);
      assert(await mobile.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
      await capture(toc, `directory-320-${open ? 'open' : 'closed'}`);
      if (open) await summary.press('Space');
    }
  } finally {
    await mobile.close();
  }
});

test('the directory tracks deep links and restores keyboard focus when closed or collapsed', async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${url}#layout-title`);
  const nav = page.getByRole('navigation', { name: 'Showcase 章节' });
  const summary = page.locator('.lds-toc summary');
  const layout = page.locator('.lds-toc a[href="#layout-title"]');
  const current = page.locator('.lds-toc [aria-current="location"]');
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current="location"]')?.hash === '#layout-title');
  assert.equal(await current.count(), 1);
  const heading = page.getByRole('heading', { name: '共享中心轴与布局宽度' });
  await page.waitForFunction(() => document.getElementById('layout-title').getBoundingClientRect().top >= document.querySelector('.lds-page-header').getBoundingClientRect().bottom);
  assert((await heading.boundingBox()).y >= (await page.getByRole('banner').boundingBox()).height, 'sticky header must not cover a deep link');

  if (!await page.locator('.lds-toc').evaluate(element => element.open)) await summary.press('Space');
  await layout.press('Escape');
  assert(!(await nav.isVisible()));
  assert(await summary.evaluate(element => element === document.activeElement && element.matches(':focus-visible')));
  await summary.press('Space');
  await layout.focus();
  await page.setViewportSize({ width: 390, height: 900 });
  await page.waitForFunction(() => document.activeElement === document.querySelector('.lds-compact-nav'));
  assert(!(await nav.isVisible()));
  await page.setViewportSize({ width: 1440, height: 500 });
  await nav.waitFor();
  assert.equal(await page.getByRole('banner').evaluate(element => getComputedStyle(element).position), 'static');
  assert.notEqual(await page.locator('.lds-toc').evaluate(element => getComputedStyle(element).position), 'sticky');
});

test('an active deep link survives breakpoint reflow without restoring a stale hash', async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${url}#workbench`);
  const aligned = () => {
    const top = document.getElementById('workbench').getBoundingClientRect().top;
    const bottom = document.querySelector('.lds-page-header').getBoundingClientRect().bottom;
    return Math.abs(top - bottom - 16) <= 1
      && document.querySelector('.lds-toc [aria-current="location"]')?.hash === '#workbench';
  };
  for (const width of [1440, 1280, 1199, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForFunction(aligned, null, { timeout: 1500 });
  }
  await page.mouse.move(160, 400);
  await page.mouse.wheel(0, -900);
  await page.waitForFunction(() => document.querySelector('.lds-toc [aria-current="location"]')?.hash !== '#workbench', null, { timeout: 2000 });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const distance = await page.locator('#workbench').evaluate(target =>
    Math.abs(target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginBlockStart)));
  assert(distance > 16, 'reflow must not restore a deep link after reading elsewhere');
  assert.notEqual(await page.locator('.lds-toc [aria-current="location"]').getAttribute('href'), '#workbench');
  assert.equal(new URL(page.url()).hash, '#workbench');

  // A host can control history scroll restoration; the page shell must not override it.
  const leftAt = await page.evaluate(() => {
    history.scrollRestoration = 'manual';
    history.pushState(null, '', '#diagrams');
    return scrollY;
  });
  const restored = await page.evaluate(() => new Promise(resolve => {
    addEventListener('hashchange', () => requestAnimationFrame(() => requestAnimationFrame(() => resolve(scrollY))), { once: true });
    history.back();
  }));
  assert.equal(new URL(page.url()).hash, '#workbench');
  assert(Math.abs(restored - leftAt) <= 2);
});

test('offline without scripting keeps native reading paths and explains unavailable actions', async () => {
  const staticPage = await browser.newPage({ offline: true, javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 320, height: 900 } });
  try {
    const external = [];
    staticPage.on('request', request => { if (/^https?:/.test(request.url())) external.push(request.url()); });
    await staticPage.goto(url);
    await staticPage.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    assert(await staticPage.getByRole('navigation', { name: 'Showcase 章节' }).isVisible());
    await staticPage.getByText('查看源码', { exact: true }).press('Enter');
    assert(await staticPage.getByRole('region', { name: '不可断行源码示例' }).isVisible());
    const table = staticPage.getByRole('region', { name: '内容容器六列对比表' });
    assert(await table.isVisible());
    await table.press('ArrowRight');
    // With scripting disabled, poll from Node rather than relying on in-page timers.
    for (let attempt = 0; attempt < 20 && !await table.evaluate(element => element.scrollLeft > 0); attempt++) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    assert(await table.evaluate(element => element.scrollLeft > 0));
    assert(await staticPage.locator('#diagrams svg[role="img"]').first().isVisible());
    assert(await staticPage.getByRole('button', { name: '下一步' }).isDisabled());
    assert(await staticPage.getByText(/关闭 JavaScript 时无法运行模拟/).isVisible());
    assert(!(await staticPage.getByText('完整当前选项：本节').isVisible()), 'current option text must not go stale when scripting is off');
    await assertReflow(staticPage);
    assert.deepEqual(external, []);
  } finally {
    await staticPage.close();
  }
});

test('the long workbench snapshot is reachable by keyboard at 320px and 200% text', async () => {
  await open(320, 600);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    await page.addStyleTag({ content: 'html { font-size: 200%; }' });
    const workbench = page.getByRole('region', { name: 'Workbench · 公共表现层' });
    const scenario = workbench.getByRole('combobox', { name: '抽象轨迹', exact: true });
    const size = workbench.getByRole('spinbutton', { name: /输入规模/ });
    await size.fill('-1');
    await size.press('Tab');
    await scenario.selectOption({ label: '长轨迹与未知状态' });
    assert(await workbench.getByText('当前轨迹：长轨迹与未知状态').isVisible());
    const prediction = workbench.getByRole('combobox', { name: '最终状态预测' });
    await prediction.selectOption('unknown');
    assert(await workbench.getByRole('button', { name: '播放' }).isDisabled());
    await workbench.getByRole('button', { name: '下一步' }).press('Enter');
    const canvas = workbench.locator('.lds-workbench-example');
    assert.equal(await canvas.getByRole('listitem').count(), 12);
    const last = canvas.getByText(/第 12 项/);
    await last.scrollIntoViewIfNeeded();
    assert(await last.evaluate(element => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const { left, right } = element.getBoundingClientRect();
      return [...range.getClientRects()].every(rect => rect.left >= left - 1 && rect.right <= right + 1);
    }), 'the final long identifier must wrap inside the canvas');
    assert(await workbench.getByText('? 未知', { exact: true }).isVisible());
    assert.equal(await workbench.locator('[data-workbench-pending]').innerText(), '未知');
    assert.equal(await prediction.inputValue(), 'unknown', 'stepping must preserve the learner prediction');
    await assertReflow(page);
    await capture(workbench.locator('#workbench-demo'), 'workbench-long-320-text200');
    await scenario.selectOption({ label: '等待后成功' });
    assert.equal(await size.inputValue(), '3', 'an invalid edit must not replace the last valid size');
    await size.fill('');
    await size.press('Tab');
    assert(await size.evaluate(element => element.validity.valueMissing), 'clearing the required size must not silently become zero');
    await size.fill('0');
    await size.press('Tab');
    await prediction.selectOption('empty');
    await workbench.getByRole('button', { name: '下一步' }).press('Enter');
    assert(await workbench.getByText('○ 空数据', { exact: true }).isVisible(), 'explicit zero must reach the empty snapshot');
  } finally {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});
