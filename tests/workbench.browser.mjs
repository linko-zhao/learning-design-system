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
    await writeFile(fileURLToPath(new URL('../docs/audit/workbench-browser-check.json', import.meta.url)), `${JSON.stringify(audit, null, 2)}\n`);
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
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '0 / 3 步');
  assert(await workbench.locator('[data-workbench-predictions]').isVisible(), 'prediction must stay separate from outcomes');

  await workbench.getByRole('button', { name: '下一步' }).click();
  assert.equal((await status.textContent()).trim(), '◷ 等待');
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '1 / 3 步');

  await workbench.getByRole('button', { name: '播放' }).click();
  assert.equal((await status.textContent()).trim(), '● 执行中');
  await workbench.getByRole('button', { name: '暂停' }).click();
  assert.equal((await status.textContent()).trim(), 'Ⅱ 已暂停');
  const pausedStep = await workbench.locator('[data-workbench-step]').textContent();
  await page.waitForTimeout(1200);
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), pausedStep, 'pause must stop playback');

  await workbench.getByRole('button', { name: '复位' }).click();
  assert.equal((await status.textContent()).trim(), '○ 初始');
  assert.equal(await workbench.locator('[data-workbench-step]').textContent(), '0 / 3 步');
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
  await page.setViewportSize({ width: 640, height: 900 });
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
