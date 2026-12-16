import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const tokens = JSON.parse(await readFile(new URL('tokens/tokens.json', root), 'utf8'));
const entries = [];
const byPath = new Map();
const kebab = value => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function walk(value, path = []) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      if (!key.startsWith('$') && !(path.length === 0 && ['name', 'version'].includes(key))) walk(child, [...path, key]);
    }
    return;
  }
  const cssPath = path[0] === 'color' ? path.slice(1) : path;
  const name = `--${cssPath.map(kebab).join('-')}`;
  entries.push({ path: path.join('.'), name, value: String(value) });
  byPath.set(path.join('.'), String(value));
}
walk(tokens);

function resolve(value) {
  return value.replace(/^\{([^}]+)\}$/, (_, path) => {
    const target = byPath.get(path);
    if (target === undefined) throw new Error(`Unknown token reference: ${path}`);
    return resolve(target);
  });
}
export const tokenCss = `:root {\n  color-scheme: light;\n${entries.map(({ name, value }) => `  ${name}: ${resolve(value)};`).join('\n')}\n}\n`;
export { entries };

async function emit(relative, content, check) {
  const url = new URL(relative, root);
  if (check) {
    const current = await readFile(url, 'utf8');
    if (current !== content) throw new Error(`Out of date: ${relative}; run npm run build`);
  } else {
    await writeFile(url, content);
  }
}

const check = process.argv.includes('--check');
const foundationCss = await readFile(new URL('styles/foundations.template.css', root), 'utf8');
const layoutCss = await readFile(new URL('styles/layout.template.css', root), 'utf8');
const controlsCss = await readFile(new URL('styles/controls.template.css', root), 'utf8');
const componentsCss = await readFile(new URL('styles/components.template.css', root), 'utf8');
const pageShellRuntime = await readFile(new URL('runtime/page-shell.template.js', root), 'utf8');
const controlsRuntime = await readFile(new URL('runtime/controls.js', root), 'utf8');
const figureRuntime = await readFile(new URL('runtime/figure.js', root), 'utf8');
const figureCss = await readFile(new URL('diagrams/figure.template.css', root), 'utf8');
const learningCss = await readFile(new URL('learning/learning.css', root), 'utf8');
const workbenchCss = await readFile(new URL('workbench/workbench.template.css', root), 'utf8');
const workbenchJs = await readFile(new URL('workbench/workbench.js', root), 'utf8');
const colorSwatches = entries
  .filter(({ path }) => path.startsWith('color.'))
  .map(({ name, value }) => `<li class="swatch"><div class="swatch-color" style="--swatch:var(${name})" aria-hidden="true"></div><div class="swatch-label"><code>${name}</code><code>${resolve(value)}</code></div></li>`)
  .join('\n');
const resolveTokenPlaceholders = content => content.replace(/\/\* @token:([\w.]+) \*\//g, (_, path) => {
  const value = byPath.get(path);
  if (value === undefined) throw new Error(`Unknown build-time token: ${path}`);
  return resolve(value);
});
const resolvedFoundationCss = resolveTokenPlaceholders(foundationCss);
const resolvedLayoutCss = resolveTokenPlaceholders(layoutCss);
const resolvedControlsCss = resolveTokenPlaceholders(controlsCss);
const resolvedComponentsCss = resolveTokenPlaceholders(componentsCss);
const resolvedFigureCss = resolveTokenPlaceholders(figureCss);
const resolvedWorkbenchCss = resolveTokenPlaceholders(workbenchCss);
const resolvedPageShellRuntime = resolveTokenPlaceholders(pageShellRuntime);
function standalone(template) {
  const html = resolveTokenPlaceholders(template
    .replace('/* @layout */', () => resolvedLayoutCss)
    .replace('/* @controls */', () => resolvedControlsCss)
    .replace('/* @components */', () => resolvedComponentsCss)
    .replace('/* @page-shell */', () => resolvedPageShellRuntime)
    .replace('/* @controls-runtime */', () => controlsRuntime)
    .replace('/* @figure-runtime */', () => figureRuntime)
    .replace('<!-- @color-swatches -->', colorSwatches))
    .replace('/* @tokens */', () => tokenCss)
    .replace('/* @foundations */', () => resolvedFoundationCss)
    .replace('/* @figure */', () => resolvedFigureCss)
    .replace('/* @learning */', () => learningCss)
    .replace('/* @workbench */', () => resolvedWorkbenchCss)
    .replace('/* @workbench-script */', () => workbenchJs);
  if (/@(?:tokens|foundations|layout|controls|components|page-shell|controls-runtime|figure|learning|workbench|workbench-script|token:|color-swatches)/.test(html)) throw new Error('Unresolved Showcase placeholder');
  return html;
}
await emit('styles/tokens.css', tokenCss, check);
await emit('styles/foundations.css', resolvedFoundationCss, check);
await emit('styles/layout.css', resolvedLayoutCss, check);
await emit('styles/controls.css', resolvedControlsCss, check);
await emit('styles/components.css', resolvedComponentsCss, check);
await emit('diagrams/figure.css', resolvedFigureCss, check);
await emit('workbench/workbench.css', resolvedWorkbenchCss, check);
await emit('runtime/page-shell.js', resolvedPageShellRuntime, check);
for (const page of ['index', 'infrastructure', 'agent-runtime']) {
  const template = await readFile(new URL(`showcase/${page}.template.html`, root), 'utf8');
  await emit(`showcase/${page}.html`, standalone(template), check);
}
if (!check) console.log(`Built ${entries.length} tokens and three standalone Showcase pages.`);
