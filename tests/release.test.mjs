import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, posix, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unzipSync } from 'fflate';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFile(join(root, path));
const runNode = (dir, script, ...args) => execFileSync(process.execPath, [join(dir, script), ...args], { cwd: dir });

async function sandbox(t) {
  const dir = await mkdtemp(join(tmpdir(), 'lds-regression-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('a fresh build recreates the committed vendor assets byte for byte and rejects stale output', async t => {
  const dir = await sandbox(t);
  const generated = ['styles/tokens.css', 'styles/layout.css', 'styles/controls.css', 'styles/components.css', 'runtime/page-shell.js', 'showcase/index.html'];
  const outputPaths = new Set(generated.map(path => join(...path.split('/'))));
  await Promise.all(['tokens', 'styles', 'runtime', 'diagrams', 'learning', 'workbench', 'showcase', 'scripts/build.mjs'].map(path =>
    cp(join(root, path), join(dir, path), { recursive: true, filter: source => !outputPaths.has(relative(root, source)) })));
  runNode(dir, 'scripts/build.mjs');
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
  for (const subdir of ['first', 'second']) runNode(root, 'scripts/release.mjs', join(dir, subdir));
  const archive = await readFile(join(dir, 'first', filename));
  const checksum = await readFile(join(dir, 'first', `${filename}.sha256`), 'utf8');
  assert.equal(checksum, `${createHash('sha256').update(archive).digest('hex')}  ${filename}\n`);
  assert.deepEqual(await readFile(join(dir, 'second', filename)), archive);
  const files = unzipSync(archive);
  for (const path of [
    'DESIGN.md', 'docs/integration.md', 'docs/audit/r5-regression.md', 'docs/audit/r5-visual-review.md',
    'diagrams/figure.css', 'learning/learning.css', 'runtime/controls.js', 'runtime/page-shell.js',
    'showcase/index.html', 'styles/components.css', 'styles/controls.css', 'styles/foundations.css',
    'styles/layout.css', 'styles/tokens.css', 'tokens/tokens.json', 'workbench/workbench.css', 'workbench/workbench.js',
  ]) assert(files[path], `missing public asset: ${path}`);
  for (const [path, bytes] of Object.entries(files)) {
    const content = Buffer.from(bytes);
    assert.deepEqual(content, await read(path), path);
    if (!path.endsWith('.md')) continue;
    for (const [, target] of content.toString().matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
      if (!/^\w+:/.test(target)) assert(files[posix.join(posix.dirname(path), target)], `${path}: missing linked asset ${target}`);
    }
  }

  // A vendor page embeds the archived runtime, not the prebuilt Showcase.
  await writeFile(join(dir, 'vendor.html'), `<!doctype html>
    <details class="lds-toc"><summary>Directory</summary><nav><a href="#topic">Topic</a></nav></details>
    <main><h1 id="topic">Topic</h1></main>
    <script>${Buffer.from(files['runtime/page-shell.js'])}</script>`);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
    await page.goto(pathToFileURL(join(dir, 'vendor.html')).href);
    const link = page.getByRole('link', { name: 'Topic' });
    assert(await link.isVisible(), 'desktop directory must start open');
    await link.press('Enter');
    assert(await link.isVisible(), 'desktop navigation must keep the directory open');
    await page.setViewportSize({ width: 390, height: 900 });
    await link.waitFor({ state: 'hidden' });
  } finally {
    await browser.close();
  }
});
