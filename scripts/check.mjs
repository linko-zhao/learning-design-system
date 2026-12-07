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
function colorNames(value, path = []) {
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => colorNames(child, [...path, key]));
  }
  return [`--${path.slice(1).map(key => key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()).join('-')}`];
}
for (const name of colorNames(tokens.color, ['color'])) {
  assert(showcase.includes(`<code>${name}</code>`), `Showcase must explain ${name}`);
}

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
const tones = ['theory', 'architecture', 'practice', 'warning', 'extension'];
const toneBackgrounds = tones.map(tone => `color.${tone}.bg`);
const textPairs = [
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
  ...['color.bg.page', 'color.bg.surface'].flatMap(bg => [['color.border.control', bg], ['color.focus.ring', bg]]),
  ...tones.map(tone => [`color.${tone}.text`, `color.${tone}.bg`]),
  ['color.graph.neutral', 'color.bg.page']
];
for (const [foreground, background] of nonTextPairs) {
  assert(ratio(value(foreground), value(background)) >= 3, `Non-text contrast failed: ${foreground} / ${background}`);
}
assert.equal(tokens.layout.reading, '48rem');
assert.equal(tokens.layout.handout, '40rem');
assert.equal(tokens.layout.wide, '70rem');
console.log(`PASS: ${Object.keys(fixed).length} fixed colors, ${textPairs.length} text pairs, ${nonTextPairs.length} non-text pairs, layout contract.`);
