import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const root = resolve('showcase/scroll-lab');
const pages = ['index.html', 'projects/aether.html', 'projects/chroma.html', 'projects/field-notes.html'];
const errors = [];
for (const page of pages) {
  const file = resolve(root, page);
  if (!existsSync(file)) { errors.push(`Missing page: ${page}`); continue; }
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:src|href)="(\.\.?\/[^"]+)"/g)) {
    const target = resolve(dirname(file), match[1]);
    if (!existsSync(target)) errors.push(`${page}: broken local reference ${match[1]}`);
  }
  if (!html.includes('<main') || !html.includes('</main>')) errors.push(`${page}: missing main landmark`);
}
for (const file of ['src/lab.js','src/aether.js','src/chroma.js','src/field-notes.js']) {
  if (!existsSync(resolve(root,file))) errors.push(`Missing module: ${file}`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Scroll Lab static structure checks passed.');
