import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const showcaseUrl = new URL('../showcase/index.html', import.meta.url).href;
const widths = [2560, 1920, 1440, 1280, 768, 390, 320];
const updateArtifacts = process.env.FIGURE_UPDATE_ARTIFACTS === '1';
const audit = {};
let browser;
let page;

function boxContains(outer, inner) {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.width <= outer.x + outer.width && inner.y + inner.height <= outer.y + outer.height;
}

before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
});

after(async () => browser?.close());

async function openShowcase(width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(showcaseUrl);
}

async function writeArtifacts() {
  if (!updateArtifacts) return;
  await mkdir(new URL('../docs/audit/screenshots/', import.meta.url), { recursive: true });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const width of widths) {
    await openShowcase(width);
    await page.locator('#diagrams').screenshot({
      path: fileURLToPath(new URL(`../docs/audit/screenshots/figure-${width}.png`, import.meta.url)),
    });
  }
  await writeFile(fileURLToPath(new URL('../docs/audit/figure-browser-check.json', import.meta.url)), `${JSON.stringify(audit, null, 2)}\n`);
}

test('ordinary Figure stays readable without page overflow at every viewport', async () => {
  const results = [];

  for (const width of widths) {
    await openShowcase(width);
    const figure = page.locator('#figure-ordinary');
    await figure.waitFor();
    const geometry = await figure.evaluate(element => {
      const caption = element.querySelector('figcaption');
      const svg = element.querySelector('svg');
      const rect = element.getBoundingClientRect();
      const introRect = document.querySelector('#diagrams > .lds-reading').getBoundingClientRect();
      return {
        captionFontSize: parseFloat(getComputedStyle(caption).fontSize),
        figureVisible: element.getBoundingClientRect().height > 0,
        svgVisible: svg.getBoundingClientRect().height > 0,
        svgTextFontSize: Math.min(...[...svg.querySelectorAll('text')].map(text => text.getScreenCTM().a * parseFloat(getComputedStyle(text).fontSize))),
        readingAxisOffset: Math.max(Math.abs(rect.x + rect.width / 2 - innerWidth / 2), Math.abs(introRect.x + introRect.width / 2 - innerWidth / 2)),
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    assert(geometry.figureVisible && geometry.svgVisible, `${width}px: ordinary diagram must remain visible`);
    assert(geometry.captionFontSize >= 14, `${width}px: caption must remain readable`);
    assert(geometry.svgTextFontSize >= 14, `${width}px: SVG labels must remain readable`);
    assert(geometry.readingAxisOffset <= 1, `${width}px: Reading content must stay on the viewport center axis`);
    assert(!geometry.pageOverflow, `${width}px: page must not scroll horizontally`);
    results.push({ width, ...geometry });
  }

  await openShowcase(320);
  await page.locator('#figure-ordinary .lds-figure-legend li').last().evaluate(element => {
    element.lastChild.textContent = `architecture_${'x'.repeat(160)}`;
  });
  const longLegendOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  assert(!longLegendOverflow, '320px: long technical legend labels must wrap without page overflow');
  audit.longLegend = { width: 320, pageOverflow: longLegendOverflow };
  audit.ordinary = results;
});

test('wide SVG keeps a keyboard-scrollable local region and a real text alternative', async () => {
  const results = [];
  for (const width of widths) {
    await openShowcase(width);
    const region = page.getByRole('region', { name: '宽图：抽象转换的完整路径' });
    await region.waitFor();
    const geometry = await region.evaluate(element => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      svgVisible: element.querySelector('svg').getBoundingClientRect().height > 0,
      pageOverflow: document.documentElement.scrollWidth > innerWidth,
    }));
    assert(geometry.svgVisible, `${width}px: wide SVG must remain visible`);
    assert(!geometry.pageOverflow, `${width}px: wide Figure must not overflow the page`);
    if (width <= 390) assert(geometry.scrollWidth > geometry.clientWidth, `${width}px: overflow must stay inside the Figure`);
    results.push({ width, ...geometry });
  }

  await openShowcase(320);
  const ordinaryRegion = page.getByRole('region', { name: '普通图：抽象输入、转换与输出' });
  const region = page.getByRole('region', { name: '宽图：抽象转换的完整路径' });
  const scrollRegions = [
    ordinaryRegion,
    region,
    page.getByRole('region', { name: '分层状态机：长短分支与异常压力示例' }),
    page.getByRole('region', { name: '时序与生命周期：同步、异步和异常' }),
    page.getByRole('region', { name: '对照路径 A：直接转换' }),
    page.getByRole('region', { name: '对照路径 B：等待后转换' }),
  ];
  for (const scrollRegion of scrollRegions) {
    for (let attempts = 0; attempts < 100 && !(await scrollRegion.evaluate(element => element === document.activeElement)); attempts++) {
      await page.keyboard.press('Tab');
    }
    assert(await scrollRegion.evaluate(element => element === document.activeElement), 'Tab must enter each scroll region');
    const focus = await scrollRegion.evaluate(element => ({ style: getComputedStyle(element).outlineStyle, width: parseFloat(getComputedStyle(element).outlineWidth) }));
    assert(focus.style === 'solid' && focus.width >= 2, 'keyboard focus must have a visible outline');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(150);
    assert(await scrollRegion.evaluate(element => element.scrollLeft > 0), 'ArrowRight must scroll the focused region');
  }
  const alternative = page.locator('#figure-wide .lds-figure-alternative');
  await alternative.locator('summary').click();
  assert(await alternative.locator('ol').isVisible(), 'text alternative must be operable without JavaScript');
  assert((await alternative.locator('ol').textContent()).includes('第二步'), 'text alternative must describe the complete path');
  audit.wide = results;
});

test('comparison Figures reflow without nested borders or unreadable captions', async () => {
  const results = [];
  for (const width of widths) {
    await openShowcase(width);
    const figures = page.locator('#figure-comparison .lds-figure-grid > figure');
    await figures.first().waitFor();
    assert.equal(await figures.count(), 2, 'comparison must contain two Figures');
    const geometry = await figures.evaluateAll(elements => ({
      captionsReadable: elements.every(element => parseFloat(getComputedStyle(element.querySelector('figcaption')).fontSize) >= 14),
      figuresVisible: elements.every(element => element.getBoundingClientRect().height > 0),
      noNestedBorders: elements.every(element => getComputedStyle(element).borderWidth === '0px'),
      svgTextFontSize: Math.min(...elements.flatMap(element => [...element.querySelectorAll('svg text')].map(text => text.getScreenCTM().a * parseFloat(getComputedStyle(text).fontSize)))),
      positions: elements.map(element => ({ x: element.getBoundingClientRect().x, y: element.getBoundingClientRect().y })),
      pageOverflow: document.documentElement.scrollWidth > innerWidth,
    }));
    assert(geometry.captionsReadable && geometry.figuresVisible, `${width}px: comparison content must stay readable`);
    assert(geometry.svgTextFontSize >= 14, `${width}px: comparison SVG labels must stay readable`);
    assert(geometry.noNestedBorders, `${width}px: comparison must not add nested Figure borders`);
    assert(!geometry.pageOverflow, `${width}px: comparison must not overflow the page`);
    if (width === 320) assert.equal(geometry.positions[0].x, geometry.positions[1].x, '320px: comparison must use one column');
    if (width === 1440) assert(geometry.positions[1].x > geometry.positions[0].x, '1440px: comparison must use two columns');
    results.push({ width, ...geometry });
  }
  audit.comparison = results;
});

test('diagram language keeps state, sequence and stress layouts readable', async () => {
  const results = [];
  for (const width of widths) {
    await openShowcase(width);
    const states = page.locator('#figure-states');
    const sequence = page.locator('#figure-sequence');
    await states.waitFor();
    const geometry = await page.evaluate(() => {
      const shortLane = document.querySelector('[data-lane="short"]').getBBox();
      const longLane = document.querySelector('[data-lane="long"]').getBBox();
      const longNode = document.querySelector('[data-node="long-label"]');
      const longText = longNode.querySelector('text').getBBox();
      const longBox = longNode.querySelector('rect').getBBox();
      const asyncEdge = document.querySelector('#figure-sequence .lds-diagram-async');
      const errorNode = document.querySelector('#figure-states [data-state="error"]');
      const emptyNode = document.querySelector('#figure-states [data-state="empty"]');
      return {
        diagramsVisible: [...document.querySelectorAll('#figure-states svg, #figure-sequence svg')].every(svg => svg.getBoundingClientRect().height > 0),
        svgTextFontSize: Math.min(...[...document.querySelectorAll('#figure-states svg text, #figure-sequence svg text')].map(text => text.getScreenCTM().a * parseFloat(getComputedStyle(text).fontSize))),
        unequalLaneHeights: longLane.height - shortLane.height >= 40,
        branchCount: document.querySelectorAll('#figure-states .lds-diagram-branch').length,
        longText: { x: longText.x, y: longText.y, width: longText.width, height: longText.height },
        longBox: { x: longBox.x, y: longBox.y, width: longBox.width, height: longBox.height },
        asyncDashed: getComputedStyle(asyncEdge).strokeDasharray !== 'none',
        errorHasText: errorNode.textContent.includes('异常'),
        emptyDashed: getComputedStyle(emptyNode.querySelector('rect')).strokeDasharray !== 'none',
        emptyHasText: emptyNode.textContent.includes('空'),
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    assert(geometry.diagramsVisible, `${width}px: state and sequence diagrams must remain visible`);
    assert(geometry.svgTextFontSize >= 14, `${width}px: diagram labels must remain readable`);
    assert(geometry.unequalLaneHeights, `${width}px: lanes must follow content height instead of equal-height whitespace`);
    assert.equal(geometry.branchCount, 2, `${width}px: short and long lanes must be parallel branches`);
    assert(boxContains(geometry.longBox, geometry.longText), `${width}px: wrapped long labels must fit their node`);
    assert(geometry.asyncDashed && geometry.emptyDashed, `${width}px: async and empty states need non-color line cues`);
    assert(geometry.errorHasText && geometry.emptyHasText, `${width}px: error and empty states need text cues`);
    assert(!geometry.pageOverflow, `${width}px: stress diagrams must not overflow the page`);
    results.push({ width, ...geometry });
  }
  audit.diagramLanguage = results;
});

test('Figures remain available offline at 200% text zoom with reduced motion', async () => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.context().setOffline(true);
  await page.goto(showcaseUrl);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const result = await page.locator('#diagrams').evaluate(element => {
    const longNode = document.querySelector('[data-node="long-label"]');
    const longText = longNode.querySelector('text').getBBox();
    const longBox = longNode.querySelector('rect').getBBox();
    return {
      longText: { x: longText.x, y: longText.y, width: longText.width, height: longText.height },
      longBox: { x: longBox.x, y: longBox.y, width: longBox.width, height: longBox.height },
      figuresVisible: [...element.querySelectorAll('svg[role="img"]')].every(svg => svg.getBoundingClientRect().height > 0),
      svgTextFontSize: Math.min(...[...element.querySelectorAll('svg[role="img"] text')].map(text => text.getScreenCTM().a * parseFloat(getComputedStyle(text).fontSize))),
      summaryTargetHeight: document.querySelector('.lds-figure-alternative summary').getBoundingClientRect().height,
      noMotion: [...element.querySelectorAll('*')].every(node => getComputedStyle(node).animationName === 'none'),
      pageOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  assert(boxContains(result.longBox, result.longText), '200% text zoom must keep the long label inside its node');
  assert(result.figuresVisible, '200% text zoom must not remove diagrams');
  assert(result.svgTextFontSize >= 28, 'SVG labels must scale with 200% root text');
  assert(result.summaryTargetHeight >= 44, 'text alternative must retain the touch target baseline');
  assert(result.noMotion, 'reduced-motion must leave Figures static');
  assert(!result.pageOverflow, '200% text zoom must not create page overflow');
  audit.accessibility = { textZoom: 200, reducedMotion: true, offline: true, ...result };
  await page.context().setOffline(false);
  await writeArtifacts();
});
