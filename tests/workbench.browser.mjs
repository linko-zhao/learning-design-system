import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { test, before, after } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const showcaseUrl = new URL('../showcase/index.html', import.meta.url).href;
const widths = [2560, 1920, 1440, 1280, 768, 390, 320];
const updateArtifacts = process.env.WORKBENCH_UPDATE_ARTIFACTS === '1';
const audit = {};
let browser;
let page;

before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage({ offline: true });
});

after(async () => {
  if (updateArtifacts) {
    await mkdir(new URL('../docs/audit/screenshots/', import.meta.url), { recursive: true });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(showcaseUrl);
      await page.locator('#workbench').screenshot({
        path: fileURLToPath(new URL(`../docs/audit/screenshots/workbench-${width}.png`, import.meta.url)),
      });
    }
    await writeFile(fileURLToPath(new URL('../docs/audit/workbench-browser-check.json', import.meta.url)), `${JSON.stringify({
      verification: {
        executed: 'Headless Chromium; offline file://; keyboard; seven widths; both references paused at 1200, 1199, 320 and 1440px; 320px with 200% root text; reduced-motion.',
        unverified: 'Safari, Firefox, physical screen readers, full WCAG conformance and course-domain regressions.',
      },
      ...audit,
    }, null, 2)}\n`);
  }
  await browser?.close();
});

test('workbench steps, plays, pauses and resets through native controls', async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(showcaseUrl);
  const workbench = page.locator('#workbench-demo');
  const status = workbench.locator('[data-workbench-status]');

  await workbench.waitFor();
  assert.equal((await status.textContent()).trim(), '○ 初始');
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '第 0 / 3 步');
  assert(await workbench.locator('[data-workbench-predictions]').isVisible(), 'prediction must stay separate from outcomes');

  await workbench.getByRole('button', { name: '下一步' }).click();
  assert.equal((await status.textContent()).trim(), '◷ 等待');
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '第 1 / 3 步');

  await workbench.getByRole('button', { name: '播放' }).click();
  assert.equal((await status.textContent()).trim(), '● 执行中 · ◷ 等待');
  await workbench.getByRole('button', { name: '暂停' }).click();
  assert.equal((await status.textContent()).trim(), 'Ⅱ 已暂停');
  const pausedStep = await workbench.locator('[data-workbench-step]').textContent();
  await page.waitForTimeout(2000);
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), pausedStep, 'pause must stop playback');

  await workbench.getByRole('button', { name: '复位' }).click();
  assert.equal((await status.textContent()).trim(), '○ 初始');
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '第 0 / 3 步');
});

test('all result states and parameter changes are operable and keep predictions separate', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(showcaseUrl);
  const workbench = page.locator('#workbench-demo');
  const status = workbench.locator('[data-workbench-status]');
  const prediction = workbench.getByLabel('最终状态预测');
  const size = workbench.getByLabel('输入规模（0–100000）');

  await prediction.selectOption('success');
  await size.fill('100000');
  await size.press('Tab');
  assert.equal((await status.textContent()).trim(), '↺ 参数已变化');
  assert.equal(await prediction.inputValue(), '', 'parameter changes clear predictions');
  assert.equal(await size.inputValue(), '100000', 'parameter changes retain the new parameter');
  assert((await workbench.locator('[data-workbench-canvas]').textContent()).includes('尚未执行'));

  await workbench.getByLabel('抽象轨迹').selectOption('failure');
  assert(await size.isDisabled(), 'input size must be disabled when it does not apply');
  await workbench.getByRole('button', { name: '下一步' }).click();
  assert.equal((await status.textContent()).trim(), '× 失败');
  assert((await workbench.locator('[data-workbench-explanation]').textContent()).includes('失败'));

  await workbench.getByLabel('抽象轨迹').selectOption('empty');
  await workbench.getByRole('button', { name: '下一步' }).click();
  assert.equal((await status.textContent()).trim(), '○ 空数据');
  assert((await workbench.locator('[data-workbench-canvas]').textContent()).includes('空'));

  await workbench.getByLabel('抽象轨迹').selectOption('complete');
  for (let index = 0; index < 3; index += 1) await workbench.getByRole('button', { name: '下一步' }).click();
  assert.equal((await status.textContent()).trim(), '✓ 成功');
  assert.equal(await workbench.locator('[data-workbench-processed]').textContent(), '100000', 'input size must affect the resulting snapshot');
  assert(await workbench.getByRole('button', { name: '播放' }).isDisabled(), 'completed playback cannot restart implicitly');
});

test('reduced motion and hidden pages stop automatic advancement without removing controls', async () => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(showcaseUrl);
  const workbench = page.locator('#workbench-demo');
  assert(await workbench.getByRole('button', { name: '播放' }).isDisabled());
  assert((await workbench.locator('[data-workbench-feedback]').textContent()).includes('减少动态效果'));
  await workbench.getByRole('button', { name: '下一步' }).focus();
  await page.keyboard.press('Enter');
  assert.equal((await workbench.locator('[data-workbench-status]').textContent()).trim(), '◷ 等待');
  const focus = await workbench.getByRole('button', { name: '上一步' }).evaluate(element => {
    element.focus();
    return { style: getComputedStyle(element).outlineStyle, width: parseFloat(getComputedStyle(element).outlineWidth) };
  });
  assert(focus.style === 'solid' && focus.width >= 2, 'controls must expose visible keyboard focus');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await workbench.getByRole('button', { name: '播放' }).click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal((await workbench.locator('[data-workbench-status]').textContent()).trim(), 'Ⅱ 已暂停');
  assert((await workbench.locator('[data-workbench-feedback]').textContent()).includes('页面已隐藏'));
});

test('workbench keeps its axis and controls usable at seven widths', async () => {
  const results = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(showcaseUrl);
    const result = await page.locator('#workbench').evaluate(element => {
      const rect = element.getBoundingClientRect();
      const controls = [...element.querySelectorAll('button, input, select')].map(control => {
        const box = control.getBoundingClientRect();
        return { width: box.width, height: box.height, fontSize: parseFloat(getComputedStyle(control).fontSize) };
      });
      return {
        axisOffset: rect.x + rect.width / 2 - innerWidth / 2,
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
        controls,
      };
    });
    assert(Math.abs(result.axisOffset) <= 1, `${width}px: workbench must stay centered`);
    assert(!result.pageOverflow, `${width}px: workbench must not overflow the page`);
    assert(result.controls.every(control => control.height >= 44 && control.width >= 24), `${width}px: controls must retain their targets`);
    if (width <= 390) assert(result.controls.every(control => control.fontSize >= 14), `${width}px: control text must remain readable`);
    results.push({ width, ...result });
  }
  audit.layout = results;
});

test('long content, extreme parameters and 200% text stay inside the workbench', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(showcaseUrl);
  const workbench = page.locator('#workbench-demo');
  await workbench.getByLabel('输入规模（0–100000）').fill('100000');
  await workbench.getByLabel('输入规模（0–100000）').press('Tab');
  await workbench.getByLabel('抽象轨迹').selectOption('empty');
  await workbench.getByRole('button', { name: '下一步' }).click();
  await workbench.locator('[data-workbench-explanation]').evaluate(element => {
    element.textContent = `parameter_${'x'.repeat(180)}：参数变化后的长解释必须断行，不得裁切或扩大页面。`;
  });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const result = await workbench.evaluate(element => ({
    pageOverflow: document.documentElement.scrollWidth > innerWidth,
    statusVisible: element.querySelector('[data-workbench-status]').getBoundingClientRect().height > 0,
    emptyVisible: element.querySelector('[data-workbench-canvas]').textContent.includes('空'),
    explanationClientWidth: element.querySelector('[data-workbench-explanation]').clientWidth,
    explanationScrollWidth: element.querySelector('[data-workbench-explanation]').scrollWidth,
    controlHeights: [...element.querySelectorAll('button')].map(control => control.getBoundingClientRect().height),
  }));
  assert(!result.pageOverflow, '200% text and long identifiers must not overflow the page');
  assert(result.statusVisible && result.emptyVisible, 'state and empty result must remain visible');
  assert(result.explanationScrollWidth <= result.explanationClientWidth + 1, 'long explanation must wrap locally');
  assert(result.controlHeights.every(height => height >= 44), '200% text must preserve control targets');
  audit.extremeContent = result;
});

test('Enter applies a parameter without submitting or reloading', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(showcaseUrl);
  const size = page.getByLabel('输入规模（0–100000）');
  await page.evaluate(() => {
    window.parameterStatuses = [];
    const status = document.querySelector('[data-workbench-status]');
    new MutationObserver(() => window.parameterStatuses.push(status.textContent)).observe(status, { childList: true });
  });
  await size.fill('2');
  await size.press('Enter');
  assert.equal(new URL(page.url()).hash, '', 'Enter must not navigate or reload the Showcase');
  assert.equal(await size.inputValue(), '2');
  await size.press('Tab');
  assert.equal((await page.locator('[data-workbench-status]').textContent()).trim(), '↺ 参数已变化');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
  assert.deepEqual(await page.evaluate(() => window.parameterStatuses), ['↺ 参数已变化'], 'one edit must produce one parameter transition');
  await page.getByRole('button', { name: '下一步' }).click();
  await page.getByRole('button', { name: '下一步' }).click();
  assert.equal(await page.locator('[data-workbench-processed]').textContent(), '2');

  await size.fill('1');
  await size.press('Tab');
  await page.getByRole('button', { name: '下一步' }).click();
  assert.equal((await page.locator('[data-workbench-status]').textContent()).trim(), '✓ 成功', 'one input must finish without an empty wait');
  assert.equal(await page.locator('[data-workbench-processed]').textContent(), '1');

  await size.fill('-1');
  await size.press('Tab');
  assert.equal((await page.locator('[data-workbench-status]').textContent()).trim(), '✓ 成功', 'invalid input must not reset valid results');
  assert.equal(await page.locator('[data-workbench-pending]').textContent(), '0', 'invalid input must not create negative metrics');
});

test('narrow 200% state geometry remains visible and unclipped', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(showcaseUrl);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const workbench = page.locator('#workbench-demo');
  const states = [];
  const capture = async name => {
    const geometry = await workbench.evaluate(element => {
      const status = element.querySelector('[data-workbench-status]').getBoundingClientRect();
      const controls = [...element.querySelectorAll('button:not(:disabled), input, select')].map(control => control.getBoundingClientRect());
      return {
        status: element.querySelector('[data-workbench-status]').textContent,
        statusVisible: status.width > 0 && status.height > 0,
        controlsInside: controls.every(rect => rect.left >= 0 && rect.right <= innerWidth),
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    assert(geometry.statusVisible && geometry.controlsInside && !geometry.pageOverflow, `${name}: state geometry must remain visible at 320px and 200% text`);
    states.push({ name, ...geometry });
  };
  await workbench.getByRole('button', { name: '下一步' }).click();
  await capture('wait');
  await workbench.getByRole('button', { name: '下一步' }).click();
  await workbench.getByRole('button', { name: '下一步' }).click();
  await capture('success');
  await workbench.getByLabel('抽象轨迹').selectOption('failure');
  await workbench.getByRole('button', { name: '下一步' }).click();
  await capture('failure');
  await workbench.getByLabel('抽象轨迹').selectOption('empty');
  await workbench.getByRole('button', { name: '下一步' }).click();
  await capture('empty');
  audit.stateGeometry = { width: 320, textZoom: 200, states };
});

for (const slug of ['agent-runtime', 'infrastructure']) {
  test(`${slug}: paused snapshots and keyboard focus survive rail and grid transitions`, async () => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
    const experiment = page.locator('#experiment');
    const rail = page.locator('.lds-toc');
    const next = experiment.locator('[data-workbench-next]');
    const play = experiment.locator('[data-workbench-play]');
    const reset = experiment.locator('[data-workbench-reset]');
    const prediction = experiment.locator('[name=prediction]');
    const left = async () => (await rail.boundingBox()).x;
    const start = await left();
    await prediction.selectOption({ index: 1 });
    await next.press('Enter');
    await play.press('Enter');
    await page.keyboard.press('Enter');
    assert.match(await experiment.locator('[data-workbench-status]').innerText(), /暂停/);
    assert.equal(await left(), start);
    const snapshot = await experiment.innerText();
    const frames = [];
    for (const width of [1200, 1199, 320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const frame = await experiment.evaluate(async el => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const box = el.getBoundingClientRect();
        const rail = document.querySelector('.lds-toc').getBoundingClientRect();
        const canvas = el.querySelector('[data-workbench-canvas]').getBoundingClientRect();
        const forms = [...el.querySelectorAll('.lds-workbench-panel > form')].map(form => form.getBoundingClientRect());
        return {
          width: innerWidth, available: box.width, center: box.left + box.width / 2,
          railLeft: rail.left, clear: rail.right <= box.left || rail.bottom <= box.top,
          stacked: forms[1].top >= forms[0].bottom, canvasVisible: canvas.width > 0 && canvas.height > 0, overflow: document.documentElement.scrollWidth - innerWidth,
          scrollY, playTop: el.querySelector('[data-workbench-play]').getBoundingClientRect().top,
          focused: el.querySelector('[data-workbench-play]').matches(':focus-visible'),
        };
      });
      assert(frame.clear && frame.focused && frame.canvasVisible && frame.overflow <= 0, JSON.stringify(frame));
      assert(Math.abs(frame.center - width / 2) <= 1);
      assert.equal(frame.stacked, width === 320, JSON.stringify(frame));
      assert.equal(await experiment.innerText(), snapshot);
      assert(await prediction.inputValue());
      // Check the native focus position before navigating back through the controls.
      await page.keyboard.press('Tab');
      assert(await reset.evaluate(button => button.matches(':focus-visible')));
      await page.keyboard.press('Shift+Tab');
      frame.keyboardReachable = await play.evaluate(button => {
        const rect = button.getBoundingClientRect();
        return button.matches(':focus-visible') && rect.top >= 0 && rect.bottom <= innerHeight &&
          document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2) === button;
      });
      assert(frame.keyboardReachable, JSON.stringify(frame));
      if (updateArtifacts && width !== 1440) {
        await page.screenshot({ path: fileURLToPath(new URL(`../docs/audit/screenshots/workbench-${slug}-${width}.png`, import.meta.url)) });
      }
      frames.push(frame);
    }
    audit[slug] = frames;
    await reset.press('Enter');
    assert(await reset.evaluate(button => button.matches(':focus-visible')));
    assert.equal(await prediction.inputValue(), '');
    await page.evaluate(() => window.scrollTo(0, 0));
    assert.equal(await left(), start);
  });
}

for (const slug of ['agent-runtime', 'infrastructure']) {
  test(`${slug}: predictions lock on start and compare only at the terminal snapshot`, async t => {
    const page = await browser.newPage({ offline: true });
    t.after(() => page.close());
    await page.clock.install();
    await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
    const panel = page.locator('.lds-workbench-panel');
    const scenario = panel.locator('[name=scenario]');
    const prediction = panel.locator('[name=prediction]');
    const next = panel.locator('[data-workbench-next]');
    const feedback = panel.locator('[data-workbench-feedback]');
    await prediction.selectOption('wait');
    await panel.locator('[data-workbench-play]').click();
    assert(await prediction.isDisabled());
    await page.clock.runFor(1000);
    assert.match(await panel.locator('[data-workbench-step]').innerText(), /^第 0 /);
    assert.doesNotMatch(await feedback.innerText(), /预测与结果/);
    await page.clock.runFor(1000);
    assert.match(await panel.locator('[data-workbench-status]').innerText(), /等待/);
    assert.doesNotMatch(await feedback.innerText(), /预测与结果/);
    await page.clock.runFor(2000);
    assert.match(await feedback.innerText(), slug === 'infrastructure' ? /预测与结果一致/ : /预测与结果不同/);
    await panel.locator('[data-workbench-reset]').click();
    assert.equal(await prediction.inputValue(), '');
    assert(await prediction.isEnabled());
    await prediction.selectOption('success');
    await scenario.selectOption('unknown');
    assert.equal(await prediction.inputValue(), '');
    assert.match(await panel.locator('[data-workbench-step]').innerText(), /^第 0 /);
    await prediction.selectOption('success');
    await next.click();
    assert.match(await panel.locator('[data-workbench-status]').innerText(), /未知/);
    assert.match(await feedback.innerText(), /预测与结果不同/);
    await panel.locator('[data-workbench-reset]').click();
    assert.equal(await scenario.inputValue(), 'unknown');
  });
}

test('infrastructure: four queue snapshots retain their distinct visuals and semantics', async () => {
  await page.goto(new URL('infrastructure.html', showcaseUrl).href);
  const panel = page.locator('#queue-workbench');
  const scenario = panel.locator('[name=scenario]');
  const nodes = panel.locator('.lds-workbench-node');
  assert.deepEqual(await scenario.locator('option').allTextContents(), ['剩余一位', '队列已满', '没有输入', '缺少回执']);
  assert.deepEqual(await nodes.allTextContents(), ['C', 'A', 'B', '空', '–']);
  await panel.locator('[data-workbench-next]').click();
  assert.deepEqual(await nodes.allTextContents(), ['–', 'A', 'B', 'C', '…']);
  assert.equal(await nodes.nth(3).evaluate(node => getComputedStyle(node).borderStyle), 'dashed');
  assert.equal(await panel.locator('.lds-workbench-flow-part:last-child small').innerText(), '等待');
  await panel.locator('[data-workbench-next]').click();
  assert.equal(await nodes.last().textContent(), '✓');
  assert(await nodes.evaluateAll(items => items.slice(1, 4).every(item => getComputedStyle(item).borderStyle === 'dashed')));
  assert.equal(await panel.locator('.lds-workbench-flow-part:last-child small').innerText(), '已完成');
  for (const [value, outcome, text, label] of [['error', '×', '未能入队', '已拒绝'], ['empty', '∅', '没有请求', '无输入'], ['unknown', '?', '缺少完成回执', '未知']]) {
    await scenario.selectOption(value);
    if (value === 'unknown') assert.deepEqual(await nodes.allTextContents(), ['?', '?', '?', '?', '?']);
    await panel.locator('[data-workbench-next]').click();
    assert.equal(await nodes.last().textContent(), outcome);
    assert.equal(await panel.locator('.lds-workbench-flow-part:last-child small').innerText(), label);
    if (value !== 'unknown') assert.equal(await nodes.first().textContent(), '–');
    assert.match(await panel.locator('[data-workbench-explanation]').innerText(), new RegExp(text));
  }
});

test('reference workbench forms and controls follow preview geometry', async () => {
  for (const slug of ['agent-runtime', 'infrastructure']) {
    for (const width of [1366, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
      const geometry = await page.locator('.lds-workbench-panel').evaluate(panel => {
        const forms = [...panel.querySelectorAll(':scope > form')].map(el => el.getBoundingClientRect());
        const controls = [...panel.querySelectorAll('.lds-workbench-controls button')].map(el => el.getBoundingClientRect());
        const canvas = panel.querySelector('[data-workbench-canvas]').getBoundingClientRect();
        const numberHeight = getComputedStyle(document.querySelector('#experiment h2'), '::before').height;
        const questionLine = getComputedStyle(document.querySelector('#experiment > p')).lineHeight;
        return { panel: panel.getBoundingClientRect().width, stacked: forms[1].top >= forms[0].bottom, forms: forms.map(rect => rect.width), controls: controls.map(rect => ({ width: rect.width, height: rect.height })), canvas: canvas.width, numberHeight: parseFloat(numberHeight), questionLine: parseFloat(questionLine), overflow: document.documentElement.scrollWidth > innerWidth };
      });
      assert(geometry.panel <= 696 && geometry.canvas > 0 && !geometry.overflow, JSON.stringify({ slug, width, geometry }));
      assert(geometry.numberHeight <= (width <= 700 ? 22 : 24) && Math.abs(geometry.questionLine - 30.6) <= 0.01, JSON.stringify({ slug, width, geometry }));
      assert.equal(geometry.stacked, width <= 360);
      if (!geometry.stacked) assert(Math.abs(geometry.forms[0] - geometry.forms[1]) < 1);
      assert(geometry.controls.every(control => control.height >= 44 && Math.abs(control.width - geometry.controls[0].width) < 1));
    }
  }
});

test('reference status labels and controls stay stable across mobile snapshots', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [slug, scenarios] of [['infrastructure', ['success', 'error', 'empty', 'unknown']], ['agent-runtime', ['complete', 'error', 'empty', 'unknown']]]) {
    await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
    const panel = page.locator('.lds-workbench-panel');
    for (const value of scenarios) {
      await panel.locator('[name=scenario]').selectOption(value);
      const controls = panel.locator('.lds-workbench-controls');
      const expectedY = await controls.evaluate(element => element.getBoundingClientRect().top + scrollY);
      for (let step = 0; step < 3; step++) {
        const label = panel.locator('[data-workbench-status]');
        const geometry = await label.evaluate(element => ({
          height: element.getBoundingClientRect().height,
          width: element.clientWidth,
          scrollWidth: element.scrollWidth,
        }));
        assert(geometry.height <= 28 && geometry.scrollWidth <= geometry.width + 1, JSON.stringify({ slug, value, step, geometry }));
        assert.equal(await controls.evaluate(element => element.getBoundingClientRect().top + scrollY), expectedY, `${slug}: ${value} step ${step}`);
        const next = panel.locator('[data-workbench-next]');
        if (await next.isDisabled()) break;
        await next.click();
      }
    }
  }
});

for (const slug of ['index', 'agent-runtime', 'infrastructure']) {
  test(`${slug}: finishing playback keeps the reader at the end of the page`, async t => {
    const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
    t.after(() => page.close());
    await page.clock.install();
    await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('[data-workbench-next]').press('Enter');
    await page.locator('[data-workbench-play]').press('Enter');
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    const position = () => page.evaluate(() => ({ y: scrollY, bottom: document.documentElement.scrollHeight - innerHeight - scrollY }));
    const before = await position();
    assert(await page.locator('[data-workbench-play]').evaluate(el => el.matches(':focus-visible') && el.getBoundingClientRect().bottom < 0));
    await page.clock.runFor(4000);
    assert.match(await page.locator('[data-workbench-status]').innerText(), /成功/);
    assert(await page.locator('[data-workbench-previous]').evaluate(el => el.matches(':focus-visible')));
    const after = await position();
    assert(Math.abs(after.bottom - before.bottom) <= 1, JSON.stringify({ before, after }));
  });
}

test('disabled step controls transfer focus locally and playback respects external focus', async t => {
  const page = await browser.newPage({ offline: true });
  t.after(() => page.close());
  await page.clock.install();
  await page.goto(showcaseUrl);
  const panel = page.locator('#workbench-demo');
  const next = panel.locator('[data-workbench-next]');
  const previous = panel.locator('[data-workbench-previous]');
  await next.press('Enter');
  await previous.press('Enter');
  assert(await next.evaluate(button => button.matches(':focus-visible')));
  for (let step = 0; step < 3; step++) await page.keyboard.press('Enter');
  assert(await previous.evaluate(button => button.matches(':focus-visible')));
  await panel.locator('[data-workbench-reset]').press('Enter');
  await panel.locator('[data-workbench-play]').press('Enter');
  const outside = page.locator('.lds-toc summary');
  await outside.focus();
  await page.clock.runFor(6000);
  assert.match(await panel.locator('[data-workbench-status]').innerText(), /成功/);
  assert(await outside.evaluate(element => element === document.activeElement));
});

test('each workbench matrix describes keyboard scrolling with a visible cue', async () => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const slug of ['index', 'agent-runtime', 'infrastructure']) {
    await page.goto(new URL(`${slug}.html`, showcaseUrl).href);
    const matrix = page.getByRole('region', { name: /.+/ }).filter({ has: page.locator(':scope > .lds-workbench-matrix') });
    assert.equal(await matrix.count(), 1, slug);
    assert.equal(await matrix.getAttribute('tabindex'), '0', slug);
    const cueId = await matrix.getAttribute('aria-describedby');
    const cue = page.locator(`.lds-scroll-cue[id="${cueId}"]`);
    assert(await cue.isVisible(), slug);
    assert.match(await cue.innerText(), /横向滚动.*方向键/, slug);
  }
});

test('long identifiers wrap while code and comparison tables scroll locally', async () => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(showcaseUrl);
  const section = page.locator('#workbench');
  await section.locator('[name=scenario]').selectOption('long');
  await section.locator('[data-workbench-next]').press('Enter');
  assert.equal(await section.locator('[data-workbench-canvas] li').count(), 12);
  await section.evaluate(el => {
    const token = 'trace_' + 'x'.repeat(180);
    for (const node of el.querySelectorAll('dt, dd, label, button, [data-workbench-status]')) node.textContent = token;
    const code = document.createElement('pre');
    code.className = 'lds-code lds-local-scroll';
    code.tabIndex = 0;
    code.setAttribute('role', 'region');
    code.setAttribute('aria-label', '轨迹代码');
    code.textContent = token;
    el.querySelector('figure').append(code);
  });
  const regions = section.locator('.lds-local-scroll');
  assert.equal(await regions.count(), 2);
  for (const scroll of await regions.all()) {
    await scroll.focus();
    assert(await scroll.evaluate(el => {
      el.scrollLeft = el.scrollWidth;
      return el === document.activeElement && el.scrollLeft > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    }));
  }
  assert(await section.evaluate(el => document.documentElement.scrollWidth <= innerWidth &&
    [...el.querySelectorAll('figure, dl, button, .lds-workbench-field, .lds-workbench-status')].every(node => node.scrollWidth <= node.clientWidth + 1)));
});
