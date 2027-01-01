import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const output = process.argv[2];
assert(output && process.argv.length === 3, 'Usage: npm run release:pack -- <output-directory>');
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root));
const { name, version } = JSON.parse(await read('package.json'));
const tokens = JSON.parse(await read('tokens/tokens.json'));
const lock = JSON.parse(await read('package-lock.json'));
assert.match(version, /^\d+\.\d+\.\d+(?:-[\w.-]+)?$/);
for (const [path, value] of [['tokens/tokens.json', tokens.version], ['package-lock.json', lock.version], ['package-lock.json packages[""]', lock.packages[''].version]]) {
  assert.equal(value, version, `${path} version must match package.json`);
}
execFileSync(process.execPath, [fileURLToPath(new URL('scripts/build.mjs', root)), '--check'], { stdio: 'inherit' });

const files = [
  'docs/releases/v0.1.0.md', 'docs/releases/v0.2.0.md', 'docs/releases/v0.3.0.md',
  'CHANGELOG.md', 'DESIGN.md', 'docs/integration.md', `docs/releases/v${version}.md`, 'scripts/verify-vendor.mjs',
  ...[
    'r5-regression.md', 'r5-visual-review.md', 'showcase-verification.md',
    'r5-acceptance.md', 'v0.2.0-scroll.md', 'scroll-agent-runtime.json', 'scroll-infrastructure.json',
    'r2-controls-verification.md', 'r2-content-components-verification.md',
    'r3-figure-verification.md', 'r3-learning-verification.md', 'workbench-browser-check.json',
    ...[
      'scroll-agent-runtime-1366', 'scroll-agent-runtime-390', 'scroll-infrastructure-1366', 'scroll-infrastructure-390',
      'foundations-320', 'typography-320', 'controls-1440', 'controls-320', 'content-components-320',
      'content-components-1440', 'workbench-320', 'showcase-controls-error-320-text200',
      'showcase-directory-1440-open', 'showcase-directory-1440-closed',
      'showcase-directory-320-open', 'showcase-directory-320-closed', 'showcase-workbench-long-320-text200',
      ...[2560, 1920, 1440, 1280, 768, 390, 320].flatMap(width => [`figure-${width}`, `learning-${width}`]),
      ...['infrastructure', 'agent-runtime'].flatMap(page => [
        '1440-open', '1440-closed', '320-open', '320-closed', '320-figure', '320-text200-unknown',
      ].map(state => `reference-${page}-${state}`)),
    ].map(name => `screenshots/${name}.png`),
    'figure-browser-check.json', 'learning-browser-check.json', 'content-components-browser-check.json',
  ].map(path => `docs/audit/${path}`),
  'tokens/tokens.json', 'styles/tokens.css', 'styles/foundations.css', 'styles/layout.css',
  'styles/controls.css', 'styles/components.css', 'runtime/page-shell.js', 'runtime/controls.js', 'runtime/figure.js',
  'diagrams/figure.css', 'learning/learning.css', 'workbench/workbench.css', 'workbench/workbench.js',
  'showcase/index.html', 'showcase/infrastructure.html', 'showcase/agent-runtime.html',
];
const archive = zipSync(Object.fromEntries(await Promise.all(files.sort().map(async path => [path, await read(path)]))), {
  mtime: new Date(2000, 0, 1),
});
const filename = `${name}-${version}.zip`;
const sha256 = createHash('sha256').update(archive).digest('hex');
const vendorLock = {
  version,
  releaseUrl: `https://github.com/linko-zhao/learning-design-system/releases/tag/v${version}`,
  sha256,
};
await mkdir(output, { recursive: true });
await writeFile(join(output, filename), archive, { flag: 'wx' });
await writeFile(join(output, `${filename}.sha256`), `${sha256}  ${filename}\n`, { flag: 'wx' });
await writeFile(join(output, `${name}-${version}.vendor-lock.json`), `${JSON.stringify(vendorLock, null, 2)}\n`, { flag: 'wx' });
console.log(`Packed ${files.length} assets: ${join(output, filename)}`);
