import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [vendor, output] = process.argv.slice(2);
const [tokens, foundations, shell] = await Promise.all([
  'styles/tokens.css', 'styles/foundations.css', 'runtime/page-shell.js',
].map(path => readFile(join(vendor, path), 'utf8')));

await writeFile(output, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Vendor fixture</title>
<style>${tokens}\n${foundations}</style>
<details class="lds-toc"><summary>Directory</summary><nav><a href="#topic">Topic</a></nav></details>
<main><h1 id="topic">Topic</h1></main>
<script>${shell}</script>
</html>\n`, { flag: 'wx' });
