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
  'DESIGN.md', 'docs/integration.md', 'docs/audit/r5-regression.md', 'docs/audit/r5-visual-review.md',
  'tokens/tokens.json', 'styles/tokens.css', 'styles/foundations.css', 'styles/layout.css',
  'docs/audit/screenshots/figure-320.png', 'docs/audit/screenshots/showcase-controls-error-320-text200.png',
  'docs/audit/screenshots/showcase-directory-1440-open.png', 'docs/audit/screenshots/showcase-workbench-long-320-text200.png',
  'styles/controls.css', 'styles/components.css', 'runtime/page-shell.js', 'runtime/controls.js',
  'diagrams/figure.css', 'learning/learning.css', 'workbench/workbench.css', 'workbench/workbench.js',
  'showcase/index.html',
];
const archive = zipSync(Object.fromEntries(await Promise.all(files.sort().map(async path => [path, await read(path)]))), {
  mtime: new Date(2000, 0, 1),
});
const filename = `${name}-${version}.zip`;
await mkdir(output, { recursive: true });
await writeFile(join(output, filename), archive, { flag: 'wx' });
await writeFile(join(output, `${filename}.sha256`), `${createHash('sha256').update(archive).digest('hex')}  ${filename}\n`, { flag: 'wx' });
console.log(`Packed ${files.length} assets: ${join(output, filename)}`);
