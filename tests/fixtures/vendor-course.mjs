import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [vendor, output] = process.argv.slice(2);
const [tokens, foundations, layout, shell] = await Promise.all([
  'styles/tokens.css', 'styles/foundations.css', 'styles/layout.css', 'runtime/page-shell.js',
].map(path => readFile(join(vendor, path), 'utf8')));

await writeFile(output, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vendor fixture</title>
<style>${tokens}\n${foundations}\n${layout}</style>
<div class="lds-page-shell">
  <details class="lds-toc"><summary>Directory</summary><nav><ul><li><a href="#topic">Topic</a></li></ul></nav></details>
  <main class="lds-page-content"><section class="lds-reading"><h1 id="topic">Topic</h1></section></main>
</div>
<script>${shell}</script>
</html>\n`, { flag: 'wx' });
