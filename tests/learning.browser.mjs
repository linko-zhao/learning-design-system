import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const showcaseUrl = new URL('../showcase/index.html', import.meta.url).href;
const widths = [2560, 1920, 1440, 1280, 768, 390, 320];
const updateArtifacts = process.env.LEARNING_UPDATE_ARTIFACTS === '1';
const audit = {};
let browser;
let page;

before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage({ javaScriptEnabled: false, offline: true });
});

after(async () => {
  if (updateArtifacts) {
    await mkdir(new URL('../docs/audit/screenshots/', import.meta.url), { recursive: true });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(showcaseUrl);
      await page.locator('#learning-components').screenshot({
        path: fileURLToPath(new URL(`../docs/audit/screenshots/learning-${width}.png`, import.meta.url)),
      });
    }
    await writeFile(fileURLToPath(new URL('../docs/audit/learning-browser-check.json', import.meta.url)), `${JSON.stringify(audit, null, 2)}\n`);
  }
  await browser?.close();
});

test('learning components compose semantically without JavaScript and keep disclosures closed', async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(showcaseUrl);

  const components = [
    '#learning-guide', '#learning-objectives', '#learning-mechanism', '#learning-source',
    '#learning-evidence', '#learning-comparison', '#learning-handout', '#learning-review',
    '#learning-answer', '#lesson-navigation',
  ];
  for (const selector of components) {
    assert.equal(await page.locator(selector).count(), 1, `${selector} must be independently available`);
  }
  assert.equal(await page.locator('#learning-objectives').getByRole('list').count(), 1, 'Objectives must expose a semantic list');
  assert.equal(await page.getByRole('figure', { name: 'Evidence · 支持材料' }).count(), 1, 'Evidence must expose its accessible figure name');
  assert.equal(await page.getByRole('navigation', { name: '示例课程导航' }).count(), 1, 'Lesson Navigation must expose its accessible name');
  assert.equal(await page.locator('#learning-source .lds-source-annotations li').count(), 2, 'Source Anatomy must connect explanations to expressions');
  assert(await page.locator('#learning-reference').getByRole('region', { name: '研究问题：组件如何保持独立？' }).isVisible(), 'Reference must expose an independently named Mechanism region');
  assert(await page.locator('#learning-mechanism > p').first().isVisible(), 'core explanation must be readable without JavaScript');
  assert.equal(await page.locator('#learning-source').evaluate(element => element.open), false, 'source must start closed');
  assert.equal(await page.locator('#learning-answer').evaluate(element => element.open), false, 'answer must start closed');
  assert(!(await page.locator('#learning-source pre').isVisible()), 'closed source must not show its code');
  assert(!(await page.locator('#learning-answer > p').isVisible()), 'closed answer must not show its answer');
  const evidenceText = await page.locator('#learning-evidence').textContent();
  assert(evidenceText.includes('来源') && evidenceText.includes('教学抽象'), 'evidence must state its source');
  assert.equal(await page.locator('#lesson-navigation a').count(), 2, 'lesson navigation must use real links');
});

test('learning components preserve the reading axis and reflow under long content', async () => {
  const results = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(showcaseUrl);
    await page.locator('#learning-source, #learning-answer').evaluateAll(elements => {
      for (const element of elements) element.open = true;
    });
    const result = await page.locator('#learning-components').evaluate(element => {
      const reading = [...element.querySelectorAll('.lds-reading, .lds-handout')].map(node => {
        const rect = node.getBoundingClientRect();
        return rect.x + rect.width / 2 - innerWidth / 2;
      });
      const comparison = element.querySelector('.lds-comparison-grid');
      const paths = [...comparison.children].map(node => {
        const rect = node.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width };
      });
      const source = element.querySelector('#learning-source pre');
      return {
        axisOffsets: reading,
        comparisonDisplay: getComputedStyle(comparison).display,
        comparisonWidth: comparison.getBoundingClientRect().width,
        comparisonGap: parseFloat(getComputedStyle(comparison).columnGap),
        paths,
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
        sourceClientWidth: source.clientWidth,
        sourceScrollWidth: source.scrollWidth,
        summaryHeights: [...element.querySelectorAll('details > summary')].map(node => node.getBoundingClientRect().height),
      };
    });
    assert(result.axisOffsets.every(offset => Math.abs(offset) <= 1), `${width}px: every reading component must stay centered`);
    assert(!result.pageOverflow, `${width}px: long learning content must not overflow the page`);
    assert(result.summaryHeights.every(height => height >= 44), `${width}px: disclosure targets must retain the touch baseline`);
    assert.equal(result.comparisonDisplay, 'grid', `${width}px: comparison must use the shared responsive grid`);
    if (width === 320) {
      assert.equal(result.paths[0].x, result.paths[1].x, '320px: comparison paths must stack');
      assert(result.sourceScrollWidth > result.sourceClientWidth, '320px: long code must scroll locally');
    }
    if (width === 1440) {
      assert(result.paths[1].x > result.paths[0].x, '1440px: comparison paths must sit side by side');
      assert(Math.abs(result.paths[0].width + result.paths[1].width + result.comparisonGap - result.comparisonWidth) <= 1, '1440px: comparison must not reserve an empty column');
    }
    results.push({ width, ...result });
  }
  audit.layout = results;
});

test('long unbroken lesson titles wrap inside their navigation links', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(showcaseUrl);
  const next = page.locator('#lesson-navigation a[rel="next"]');
  await next.locator('span').last().evaluate(element => {
    element.textContent = `lesson_${'x'.repeat(180)}`;
  });
  const result = await next.evaluate(element => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    pageOverflow: document.documentElement.scrollWidth > innerWidth,
  }));
  assert(!result.pageOverflow, '320px: a long lesson title must not widen the page');
  assert(result.scrollWidth <= result.clientWidth + 1, '320px: a long lesson title must wrap inside its link');
  audit.longLessonTitle = result;
});

test('native disclosures, code scrolling and lesson links work from the keyboard', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(showcaseUrl);
  const sourceSummary = page.locator('#learning-source > summary');
  await sourceSummary.focus();
  await page.keyboard.press('Enter');
  assert(await page.locator('#learning-source').evaluate(element => element.open), 'Enter must open source');
  const sourceFocus = await sourceSummary.evaluate(element => ({
    style: getComputedStyle(element).outlineStyle,
    width: parseFloat(getComputedStyle(element).outlineWidth),
  }));
  assert(sourceFocus.style === 'solid' && sourceFocus.width >= 2, 'source summary must show keyboard focus');

  const code = page.getByRole('region', { name: '示例源码，可横向滚动' });
  await code.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  assert(await code.evaluate(element => element.scrollLeft > 0), 'ArrowRight must scroll long source code');

  const answerSummary = page.locator('#learning-answer > summary');
  await answerSummary.focus();
  await page.keyboard.press('Space');
  assert(await page.locator('#learning-answer').evaluate(element => element.open), 'Space must open an answer');
  assert(await page.locator('#learning-answer > p').isVisible(), 'opened answer must be readable');
  await page.keyboard.press('Space');
  assert(!(await page.locator('#learning-answer').evaluate(element => element.open)), 'Space must close an answer');
  await page.keyboard.press('Tab');
  const previous = page.locator('#lesson-navigation a').first();
  assert(await previous.evaluate(element => element === document.activeElement), 'Tab must reach lesson navigation');
  await page.keyboard.press('Enter');
  await page.waitForURL(`${showcaseUrl}#learning-guide`);
  assert.equal(new URL(page.url()).hash, '#learning-guide', 'lesson links must navigate without JavaScript');
  audit.keyboard = { sourceFocus, answerSpace: true, localCodeScroll: true, lessonLink: true };
});

test('learning content stays readable offline at 200% root text with reduced motion', async () => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(showcaseUrl);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.locator('#learning-source, #learning-answer').evaluateAll(elements => {
    for (const element of elements) element.open = true;
  });
  const result = await page.locator('#learning-components').evaluate(element => ({
    handoutFontSize: parseFloat(getComputedStyle(element.querySelector('.lds-handout-article')).fontSize),
    noMotion: [...element.querySelectorAll('*')].every(node => getComputedStyle(node).animationName === 'none'),
    pageOverflow: document.documentElement.scrollWidth > innerWidth,
    sourceScrollsLocally: element.querySelector('#learning-source pre').scrollWidth > element.querySelector('#learning-source pre').clientWidth,
    summaryHeights: [...element.querySelectorAll('details > summary')].map(node => node.getBoundingClientRect().height),
  }));
  assert(result.handoutFontSize >= 34, 'Handout text must scale with the root font size');
  assert(result.noMotion, 'reduced-motion must keep learning components static');
  assert(!result.pageOverflow, '200% root text must not create page overflow');
  assert(result.sourceScrollsLocally, '200% root text must retain local source scrolling');
  assert(result.summaryHeights.every(height => height >= 44), '200% root text must preserve disclosure targets');
  audit.accessibility = { offline: true, javaScript: false, reducedMotion: true, textZoom: 200, ...result };
});
