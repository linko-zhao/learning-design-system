import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFile(join(root, path));
const node = (dir, script, ...args) => execFileSync(process.execPath, [join(dir, script), ...args], { cwd: dir });

async function sandbox(t) {
  const dir = await mkdtemp(join(tmpdir(), 'lds-regression-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('a fresh build recreates the committed vendor assets byte for byte and rejects stale output', async t => {
  const dir = await sandbox(t);
  const generated = ['styles/tokens.css', 'styles/layout.css', 'styles/controls.css', 'styles/components.css', 'showcase/index.html'];
  await Promise.all(['tokens', 'styles', 'runtime', 'diagrams', 'learning', 'workbench', 'showcase', 'scripts/build.mjs'].map(path =>
    cp(join(root, path), join(dir, path), { recursive: true, filter: source => !generated.includes(source.slice(root.length)) })));
  node(dir, 'scripts/build.mjs');
  for (const path of generated) assert.deepEqual(await readFile(join(dir, path)), await read(path), path);
  await writeFile(join(dir, generated[0]), '/* stale CSS */');
  const check = spawnSync(process.execPath, ['scripts/build.mjs', '--check'], { cwd: dir, encoding: 'utf8' });
  assert.equal(check.status, 1, check.error?.message ?? check.stderr);
  assert.match(check.stderr, /Out of date: styles\/tokens\.css/);
});

test('the versioned vendor ZIP has a reproducible checksum and all public assets', async t => {
  const dir = await sandbox(t);
  const { version } = JSON.parse(await read('tokens/tokens.json'));
  const filename = `learning-design-system-${version}.zip`;
  for (const subdir of ['first', 'second']) {
    await mkdir(join(dir, subdir));
    node(root, 'scripts/release.mjs', join(dir, subdir));
  }
  const archive = await readFile(join(dir, 'first', filename));
  const checksum = await readFile(join(dir, 'first', `${filename}.sha256`), 'utf8');
  assert.equal(checksum, `${createHash('sha256').update(archive).digest('hex')}  ${filename}\n`);
  assert.deepEqual(await readFile(join(dir, 'second', filename)), archive);
  const files = unzipSync(archive);
  assert.deepEqual(Object.keys(files).sort(), [
    'DESIGN.md', 'diagrams/figure.css', 'docs/audit/r5-regression.md', 'docs/audit/r5-visual-review.md',
    'docs/integration.md', 'learning/learning.css', 'runtime/controls.js', 'runtime/page-shell.js',
    'showcase/index.html', 'styles/components.css', 'styles/controls.css', 'styles/foundations.css',
    'styles/layout.css', 'styles/tokens.css', 'tokens/tokens.json', 'workbench/workbench.css', 'workbench/workbench.js',
    'docs/audit/screenshots/figure-320.png', 'docs/audit/screenshots/showcase-controls-error-320-text200.png',
    'docs/audit/screenshots/showcase-directory-1440-open.png', 'docs/audit/screenshots/showcase-workbench-long-320-text200.png',
  ].sort());
  for (const [path, bytes] of Object.entries(files)) assert.deepEqual(Buffer.from(bytes), await read(path), path);
});
