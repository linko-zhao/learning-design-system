import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const tokens = JSON.parse(await readFile(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
const fixed = {
  '--bg-page': '#FAFAFA', '--bg-surface': '#FFFFFF', '--bg-subtle': '#F4F4F4', '--bg-hover': '#EEEEEE',
  '--text-heading': '#383838', '--text-primary': '#525252', '--text-secondary': '#737373', '--text-disabled': '#A3A3A3',
  '--border-default': '#E5E5E5', '--border-strong': '#D4D4D4',
  '--theory-bg': '#EFF2EF', '--theory-border': '#DCE3DC', '--theory-text': '#536B58',
  '--architecture-bg': '#EDF1F4', '--architecture-border': '#DCE3E9', '--architecture-text': '#536979',
  '--practice-bg': '#F3F0EB', '--practice-border': '#E5DFD5', '--practice-text': '#77674F',
  '--warning-bg': '#F4EEEC', '--warning-border': '#E7DAD6', '--warning-text': '#8B6159',
  '--extension-bg': '#F0EDF3', '--extension-border': '#E2DCE8', '--extension-text': '#71617F'
};
const css = await readFile(new URL('../styles/tokens.css', import.meta.url), 'utf8');
for (const [name, value] of Object.entries(fixed)) assert(css.includes(`${name}: ${value};`), `${name} must retain its fixed value`);
assert(!/^\s*--(?:name|version):/m.test(css), 'Metadata must not become CSS variables');
const showcase = await readFile(new URL('../showcase/index.html', import.meta.url), 'utf8');
const layoutCss = await readFile(new URL('../styles/layout.css', import.meta.url), 'utf8');
const controlsCss = await readFile(new URL('../styles/controls.template.css', import.meta.url), 'utf8');
const componentsCss = await readFile(new URL('../styles/components.template.css', import.meta.url), 'utf8');
assert.match(controlsCss, /min-block-size: var\(--control-min\)/, 'Controls must use the 44px target baseline');
assert.match(controlsCss, /min-inline-size: var\(--control-min\)/, 'Clickable controls must meet the 44px inline baseline');
assert.match(controlsCss, /calc\(var\(--icon-stroke\) \* 1px\)/, 'Spinner must use the shared icon stroke');
assert.match(controlsCss, /\.lds-segmented input:not\(:disabled\) \+ label:active/, 'Segmented labels must expose pressed feedback');
assert.match(controlsCss, /:focus-visible/, 'Controls must expose keyboard focus');
assert.match(controlsCss, /:disabled/, 'Controls must style native disabled state');
assert.match(controlsCss, /\[aria-busy="true"\]/, 'Controls must expose loading state');
assert.match(controlsCss, /@media \(hover: hover\)[\s\S]*?:hover/, 'Hover feedback must require a hover-capable pointer');
assert.match(controlsCss, /@media \(max-width: \/\* @token:breakpoint\.narrow \*\/\)[\s\S]*?font-size: var\(--control-input-font\)/, 'Narrow inputs and selects must use at least 16px');
const shellRuntime = await readFile(new URL('../runtime/page-shell.js', import.meta.url), 'utf8');
assert.doesNotMatch(layoutCss + shellRuntime, /--lds-adjacent-width|data-lds-wide-avoidance|avoidWide/, 'Scrolling must not drive directory layout');
assert(!layoutCss.includes('@token:'), 'Shared layout CSS must resolve build-time breakpoints');
assert.match(layoutCss, /@media \(min-width: 75rem\) and \(height > 40rem\)/, 'Sticky desktop navigation needs enough viewport height');
// Keep naming and reference oracles independent from build.mjs to catch generator drift.
function colorEntries(value, path = []) {
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => colorEntries(child, [...path, key]));
  }
  return [{ name: `--${path.slice(1).map(key => key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()).join('-')}`, path: path.join('.') }];
}
const colors = colorEntries(tokens.color, ['color']);
for (const { name } of colors) assert(showcase.includes(`<code>${name}</code>`), `Showcase must explain ${name}`);

// Bind contrast checks to the CSS rules that render each semantic color.
function assertRule(selector, ...declarations) {
  const start = showcase.indexOf(`\n${selector} {`);
  assert(start >= 0, `Showcase must retain the ${selector} rule`);
  const end = showcase.indexOf('}', start);
  const rule = showcase.slice(start, end);
  for (const declaration of declarations) {
    const match = declaration.match(/^([-\w]+): (.*);$/);
    const property = match[1], expected = match[2];
    const actual = rule.match(new RegExp(`(?:^|[;{])\\s*${property}\\s*:\\s*([^;]+);`));
    assert(actual?.[1].trim() === expected, `${selector} must use ${declaration}`);
  }
}
const renderedRules = [
  ['body', 'color: var(--reading-body);', 'background: var(--bg-page);'],
  ['h1, h2, h3, h4', 'color: var(--reading-heading);'],
  ['a', 'color: var(--link-text);'],
  [':focus-visible', 'outline: var(--focus-width) solid var(--focus-ring);'],
  ['pre', 'background: var(--bg-subtle);'],
  ['.lds-meta', 'color: var(--text-secondary-tinted);'],
  ['.lds-page-header', 'background: var(--bg-surface);'],
  ['.showcase-hero', 'background: var(--bg-surface);'],
  ['.type-page-title', 'color: var(--reading-heading);'],
  ['figcaption', 'color: var(--text-secondary-tinted);', 'font-weight: var(--font-weight-medium);'],
  ['.swatch', 'background: var(--bg-surface);'],
  ['.token-card', 'background: var(--bg-surface);'],
  ['.space-demo', 'background: var(--graph-neutral);'],
  ['.layout-demo > div', 'background: var(--bg-surface);', 'border-inline: 2px solid var(--graph-neutral);'],
  ['.radius-demo', 'border: var(--border-width) solid var(--border-control);'],
  ['.control-sample > span', 'background: var(--bg-surface);', 'border: var(--border-width) solid var(--border-control);'],
  ['.lds-button[aria-busy="true"], .lds-icon-button[aria-busy="true"]', 'color: var(--text-primary);', 'border-color: var(--border-control);']
];
for (const [selector, ...declarations] of renderedRules) assertRule(selector, ...declarations);

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}
function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + .05) / (low + .05);
}
function value(path) {
  const token = path.split('.').reduce((current, key) => current[key], tokens);
  return token.replace(/^\{([^}]+)\}$/, (_, reference) => value(reference));
}
for (const { name, path } of colors) {
  assert(css.includes(`  ${name}: ${value(path)};`), `Generated CSS must resolve ${name}`);
  const swatch = `--swatch:var(${name})`;
  const start = showcase.indexOf(swatch);
  assert(start >= 0, `Showcase must paint ${name}`);
  const end = showcase.indexOf('</li>', start);
  assert(showcase.slice(start, end).includes(`<code>${name}</code><code>${value(path)}</code>`), `Showcase must label the painted ${name} with its resolved value`);
}
const tones = ['theory', 'architecture', 'practice', 'warning', 'extension'];
const toneBackgrounds = tones.map(tone => `color.${tone}.bg`);
for (const tone of tones) {
  assertRule(`.lds-callout[data-tone="${tone}"]`, `background: var(--${tone}-bg);`, `border-color: var(--${tone}-text);`);
}
const textPairs = [
  ...['body', 'heading', 'emphasis'].flatMap(role => ['color.bg.page', 'color.bg.surface', 'color.bg.subtle', ...toneBackgrounds].map(bg => [`color.reading.${role}`, bg])),
  ...['heading', 'primary'].flatMap(role => ['color.bg.page', 'color.bg.surface', 'color.bg.subtle', ...toneBackgrounds].map(bg => [`color.text.${role}`, bg])),
  ...['color.bg.page', 'color.bg.surface'].map(bg => ['color.text.secondary', bg]),
  ...['color.bg.page', 'color.bg.surface', 'color.bg.subtle', ...toneBackgrounds].map(bg => ['color.text.secondaryTinted', bg]),
  ...tones.map(tone => [`color.${tone}.text`, `color.${tone}.bg`]),
  ...['color.action.bg', 'color.action.hover', 'color.action.active'].map(bg => ['color.action.text', bg]),
  ...['color.bg.page', 'color.bg.surface'].map(bg => ['color.link.text', bg]),
  ...Object.keys(tokens.color.state).map(state => [`color.state.${state}.text`, `color.state.${state}.bg`])
];
for (const [foreground, background] of textPairs) {
  assert(ratio(value(foreground), value(background)) >= 4.5, `Text contrast failed: ${foreground} / ${background}`);
}
const nonTextPairs = [
  ...['color.bg.page', 'color.bg.subtle'].flatMap(bg => [['color.reading.emphasis', bg], ['color.focus.ring', bg]]),
  ...['color.bg.page', 'color.bg.surface'].flatMap(bg => [['color.border.control', bg], ['color.focus.ring', bg]]),
  ...['color.bg.surface', 'color.bg.subtle'].map(bg => ['color.border.control', bg]),
  ...tones.map(tone => [`color.${tone}.text`, `color.${tone}.bg`]),
  ['color.graph.neutral', 'color.bg.page'],
  ['color.graph.neutral', 'color.bg.surface']
];
for (const [foreground, background] of nonTextPairs) {
  assert(ratio(value(foreground), value(background)) >= 3, `Non-text contrast failed: ${foreground} / ${background}`);
}
assert.equal(tokens.font.size.section, '1.5rem');
assert.equal(tokens.font.size.subsection, '1.25rem');
assert.equal(tokens.font.size.detailHeading, '1.0625rem');
assert.equal(tokens.control.inputFont, '1rem');
assert.equal(tokens.space['4'], '1rem');
assert.equal(tokens.space['8'], '2rem');
assert.equal(tokens.space['12'], '3rem');
assert.equal(tokens.layout.reading, '43.5rem');
assert.equal(tokens.layout.handout, '{layout.reading}');
assert.equal(tokens.layout.wide, '70rem');
assert.equal(tokens.layout.workbench, '70rem');
assert.equal(tokens.layout.toc, '14.5rem');
assert.equal(tokens.layout.tocGap, '2.5rem');
assert(/<div class="lds-page-shell">\s*<details class="lds-toc" open>[\s\S]*?<main[^>]+class="showcase-main lds-page-content"/.test(showcase), 'Page Shell must keep TOC independent from page content');
assert(/class="[^"]*lds-local-scroll[^"]*" tabindex="0" role="region" aria-label=/.test(showcase), 'Local overflow must be named and keyboard-focusable');
for (const id of ['demo-input', 'demo-select', 'demo-checkbox', 'demo-radio', 'segment-one', 'segment-two', 'demo-progress']) {
  assert(new RegExp(`<label[^>]+for="${id}"`).test(showcase), `${id} must have an explicit label`);
}
for (const className of ['lds-button', 'lds-icon-button', 'lds-input', 'lds-select', 'lds-choice', 'lds-segmented', 'lds-status', 'lds-progress']) {
  assert(showcase.includes(className), `Showcase must demonstrate ${className}`);
}
assert(/<button[^>]+class="lds-icon-button"[^>]+aria-label="[^"]+"/.test(showcase), 'Icon button must have an accessible name');
assert(/<button[^>]+aria-disabled="true"[^>]+aria-busy="true"/.test(showcase), 'Loading button must remain focusable and expose its state');
assert(/<button[^>]+disabled>/.test(showcase), 'Showcase must demonstrate native disabled state');
assert(showcase.includes('data-value-output="demo-select-value"'), 'Long select values must have a visible full-text equivalent');
assert(!/<span class="lds-status"[^>]+role="status"/.test(showcase), 'Static status specimens must not be live regions');
for (const state of ['success', 'wait', 'error', 'running', 'unknown']) {
  assert(showcase.includes(`class="lds-status" data-state="${state}"`), `Showcase must demonstrate ${state} status with text`);
}
for (const id of ['demo-progress', 'demo-progress-loading']) {
  assert(new RegExp(`id="${id}"[^>]+aria-labelledby="${id}-label"`).test(showcase), `${id} must expose its visible label as its accessible name`);
}
for (const id of ['source-disclosure', 'answer-disclosure']) {
  assert(new RegExp(`<details class="lds-disclosure" id="${id}"(?![^>]* open)[^>]*>\\s*<summary>`).test(showcase), `${id} must use a closed native disclosure`);
}
assert(/<p id="core-explanation">/.test(showcase), 'Core explanations must remain outside disclosures');
assert(showcase.includes('data-kind="answer"'), 'Showcase must demonstrate Answer Disclosure');
assert(componentsCss.includes('.lds-table {\n  inline-size: 100%;'), 'Ordinary tables must fit and wrap within their container');
assert(componentsCss.includes('.lds-table-scroll > .lds-table {\n  inline-size: max-content;'), 'Intrinsic table width must be limited to local scroll wrappers');
assert(componentsCss.includes('.lds-scroll-cue {') && componentsCss.includes('font-weight: var(--font-weight-medium);'), 'Scroll cues must use Support typography');
assert(componentsCss.includes('.lds-disclosure summary:active'), 'Disclosure must expose pressed feedback');
assert(/<pre class="lds-code lds-local-scroll" id="demo-code" tabindex="0" role="region" aria-label="[^"]+" aria-describedby="demo-code-cue">/.test(showcase), 'Code Block must be a named, described, keyboard-focusable scroll region');
assert(/<div class="lds-table-scroll lds-local-scroll" id="demo-table-scroll" tabindex="0" role="region" aria-label="[^"]+" aria-describedby="demo-table-cue">/.test(showcase), 'Table must use a named, described, keyboard-focusable scroll region');
assert(showcase.includes('id="demo-code-cue"') && showcase.includes('id="demo-table-cue"'), 'Overflow regions must have visible scrolling cues');
const demoTables = [...showcase.matchAll(/<table class="lds-table">[\s\S]*?<\/table>/g)].map(match => match[0]);
assert(demoTables.some(table => (table.match(/<th scope="col">/g) ?? []).length >= 5), 'Showcase table must exercise at least five columns');
console.log(`PASS: ${Object.keys(fixed).length} fixed colors, ${textPairs.length} text pairs, ${nonTextPairs.length} non-text pairs, ${renderedRules.length + tones.length} rendered color bindings, layout and control contracts.`);
