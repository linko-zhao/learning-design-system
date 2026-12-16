import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, posix, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unzipSync, zipSync } from 'fflate';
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
  const generated = ['styles/tokens.css', 'styles/layout.css', 'styles/controls.css', 'styles/components.css', 'runtime/page-shell.js',
    'showcase/index.html', 'showcase/infrastructure.html', 'showcase/agent-runtime.html'];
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

test('a pinned vendor ZIP verifies reproducibly and supports offline upgrade and rollback', async t => {
  const dir = await sandbox(t);
  const { version } = JSON.parse(await read('tokens/tokens.json'));
  const filename = `learning-design-system-${version}.zip`;
  for (const [subdir, TZ] of [['first', 'UTC'], ['second', 'Pacific/Auckland']]) {
    execFileSync(process.execPath, [join(root, 'scripts/release.mjs'), join(dir, subdir)], {
      cwd: root, env: { ...process.env, TZ },
    });
  }
  const archive = await readFile(join(dir, 'first', filename));
  const checksum = await readFile(join(dir, 'first', `${filename}.sha256`), 'utf8');
  assert.equal(checksum, `${createHash('sha256').update(archive).digest('hex')}  ${filename}\n`);
  assert.deepEqual(await readFile(join(dir, 'second', filename)), archive);
  const lockName = `learning-design-system-${version}.vendor-lock.json`;
  const lockPath = join(dir, 'first', lockName);
  const lock = JSON.parse(await readFile(lockPath, 'utf8'));
  assert.equal(lock.version, version);
  assert.equal(lock.releaseUrl, `https://github.com/linko-zhao/learning-design-system/releases/tag/v${version}`);
  assert.deepEqual(await readFile(join(dir, 'second', lockName)), await readFile(lockPath));
  const zipPath = join(dir, 'first', filename);
  const files = unzipSync(archive);
  const verifier = 'verify-vendor.mjs';
  assert(files[`scripts/${verifier}`], 'missing packaged vendor verifier');
  await writeFile(join(dir, verifier), files[`scripts/${verifier}`]);
  runNode(dir, verifier, lockPath, zipPath);
  const invalidLockPath = join(dir, 'bad-lock.json');
  const verify = (metadata, zip) => spawnSync(process.execPath, [
    join(dir, verifier), metadata, zip,
  ], { cwd: dir, encoding: 'utf8' });
  function rejects(metadata, zip, reason) {
    const result = verify(metadata, zip);
    assert.equal(result.status, 1, result.error?.message ?? result.stderr);
    assert.match(result.stderr, reason);
  }
  await writeFile(invalidLockPath, JSON.stringify({ ...lock, releaseUrl: lock.releaseUrl.replace(`/tag/v${version}`, '/latest') }));
  rejects(invalidLockPath, zipPath, /Invalid Release URL/);
  await writeFile(invalidLockPath, JSON.stringify({ ...lock, sha256: '' }));
  rejects(invalidLockPath, zipPath, /Invalid SHA-256/);
  rejects(lockPath, join(dir, 'other.zip'), /Expected archive name/);
  const tamperedPath = join(dir, 'second', filename);
  const tampered = Buffer.from(archive);
  tampered[0] ^= 1;
  await writeFile(tamperedPath, tampered);
  rejects(lockPath, tamperedPath, /SHA-256 mismatch/);
  for (const path of [
    `docs/releases/v${version}.md`, 'docs/audit/v0.2.0-scroll.md', 'docs/releases/v0.2.0.md',
    'CHANGELOG.md', 'DESIGN.md', 'docs/integration.md', 'docs/audit/r5-regression.md', 'docs/audit/r5-visual-review.md',
    'diagrams/figure.css', 'learning/learning.css', 'runtime/controls.js', 'runtime/figure.js', 'runtime/page-shell.js',
    'showcase/infrastructure.html', 'showcase/agent-runtime.html',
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

  const activeLock = join(dir, 'vendor-lock.json');
  const buildCourse = async (zip, name) => {
    runNode(dir, verifier, activeLock, zip);
    const assets = await mkdtemp(join(dir, 'assets-'));
    execFileSync('unzip', ['-q', zip, '-d', assets]);
    const html = join(dir, `${name}.html`);
    runNode(root, 'tests/fixtures/vendor-course.mjs', assets, html);
    await rm(assets, { recursive: true });
    return html;
  };
  await writeFile(activeLock, await readFile(lockPath));
  const historical = await buildCourse(zipPath, 'historical');
  const original = await readFile(historical);

  // A second fixture version changes a visible style without changing real release assets.
  const nextVersion = `${Number(version.split('.')[0]) + 1}.0.0-fixture`;
  const nextZipPath = join(dir, `learning-design-system-${nextVersion}.zip`);
  const nextColor = 'rgb(1, 2, 3)';
  files['styles/foundations.css'] = Buffer.concat([
    files['styles/foundations.css'], Buffer.from(`\nbody { background-color: ${nextColor}; }\n`),
  ]);
  const nextTokens = JSON.parse(Buffer.from(files['tokens/tokens.json']).toString());
  files['tokens/tokens.json'] = Buffer.from(JSON.stringify({ ...nextTokens, version: nextVersion }));
  const nextZip = zipSync(files);
  await writeFile(nextZipPath, nextZip);
  await writeFile(activeLock, JSON.stringify({
    version: nextVersion,
    releaseUrl: lock.releaseUrl.replace(`/v${version}`, `/v${nextVersion}`),
    sha256: createHash('sha256').update(nextZip).digest('hex'),
  }));
  rejects(activeLock, zipPath, /Expected archive name/);
  const upgraded = await buildCourse(nextZipPath, 'upgraded');
  assert.deepEqual(await readFile(historical), original, 'the upgrade must not change historical HTML');
  await writeFile(activeLock, await readFile(lockPath));
  const restored = await buildCourse(zipPath, 'restored');
  assert.deepEqual(await readFile(restored), original, 'the previous pin must reproduce the previous HTML');
  assert.deepEqual(await readFile(historical), original, 'the rollback must not change historical HTML');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
    await page.goto(pathToFileURL(upgraded).href);
    const background = () => page.locator('body').evaluate(body => getComputedStyle(body).backgroundColor);
    assert.equal(await background(), nextColor, 'the upgrade must use the new CSS');
    await page.goto(pathToFileURL(restored).href);
    assert.notEqual(await background(), nextColor, 'the restored page must use the old CSS');
    const link = page.getByRole('link', { name: 'Topic' });
    assert(await link.isVisible(), 'desktop directory must start open');
    const directory = page.locator('.lds-toc');
    const topic = page.getByRole('heading', { name: 'Topic' });
    assert.equal(await directory.evaluate(el => getComputedStyle(el).position), 'sticky');
    const { x, width } = await topic.boundingBox();
    assert.equal(x + width / 2, 720);
    assert.equal(x - await directory.evaluate(el => el.getBoundingClientRect().right), 40);
    await page.locator('main').evaluate(main => {
      const region = document.createElement('section');
      region.className = 'lds-wide';
      region.textContent = 'Wide content rendered after load';
      main.prepend(region);
    });
    await page.waitForFunction(() => {
      const wide = document.querySelector('.lds-wide').getBoundingClientRect();
      const rail = document.querySelector('.lds-toc').getBoundingClientRect();
      return wide.width === 696 && rail.right === innerWidth / 2 - 388 && wide.top < rail.bottom && wide.bottom > rail.top && wide.left - rail.right >= 39;
    });
    await link.press('Enter');
    assert(await link.isVisible(), 'desktop navigation must keep the directory open');
    await page.waitForFunction(() => document.activeElement.id === 'topic');
    await page.setViewportSize({ width: 390, height: 900 });
    await link.waitFor({ state: 'hidden' });

    const extracted = join(dir, 'showcase-candidate');
    execFileSync('unzip', ['-q', zipPath, 'showcase/*', '-d', extracted]);
    const entry = pathToFileURL(join(extracted, 'showcase/index.html')).href;
    for (const slug of ['infrastructure', 'agent-runtime']) {
      await page.goto(entry);
      await page.locator(`a[href="${slug}.html"]`).press('Enter');
      await page.waitForURL(new URL(`${slug}.html`, entry).href);
      await page.getByRole('button', { name: '下一步', exact: true }).press('Enter');
      assert.match(await page.locator('[data-workbench-status]').innerText(), /等待/);
    }
  } finally {
    await browser.close();
  }
});
