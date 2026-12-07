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

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}
function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + .05) / (low + .05);
}
const textPairs = [
  ['#383838', '#FAFAFA'], ['#525252', '#FFFFFF'], ['#737373', '#FAFAFA'], ['#666666', '#F4F4F4'],
  ['#536B58', '#EFF2EF'], ['#536979', '#EDF1F4'], ['#77674F', '#F3F0EB'], ['#8B6159', '#F4EEEC'], ['#71617F', '#F0EDF3'],
  ['#FFFFFF', '#454545'], ['#405B70', '#FAFAFA']
];
for (const pair of textPairs) assert(ratio(...pair) >= 4.5, `Text contrast failed: ${pair.join(' / ')}`);
for (const pair of [['#777777', '#FFFFFF'], ['#495967', '#FAFAFA']]) assert(ratio(...pair) >= 3, `Non-text contrast failed: ${pair.join(' / ')}`);
assert.equal(tokens.layout.reading, '48rem');
assert.equal(tokens.layout.handout, '40rem');
assert.equal(tokens.layout.wide, '70rem');
console.log(`PASS: ${Object.keys(fixed).length} fixed colors, ${textPairs.length} text pairs, 2 non-text pairs, layout contract.`);
