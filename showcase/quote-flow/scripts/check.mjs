import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const path = 'showcase/quote-flow/index.html';
const html = readFileSync(path, 'utf8');
const errors = [];
for (const [needle, label] of [
  ['<main id="main">', 'main landmark'],
  ['class="skip-link"', 'skip navigation'],
  ['prefers-reduced-motion:reduce', 'reduced-motion styles'],
  ['new THREE.WebGLRenderer', 'WebGL renderer'],
  ['Speculative concept', 'concept disclaimer'],
  ['no live prices or production rules', 'pricing limitation']
]) if (!html.includes(needle)) errors.push('Missing ' + label);
const modules = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
if (modules.length !== 1) errors.push('Expected exactly one module script');
if (modules.length === 1) {
  const temp = join(tmpdir(), 'aman-quote-flow-module-check.mjs');
  writeFileSync(temp, modules[0][1], 'utf8');
  const result = spawnSync(process.execPath, ['--check', temp], { encoding: 'utf8' });
  if (result.status !== 0) errors.push('Module syntax error: ' + (result.stderr || result.stdout));
  if (existsSync(temp)) unlinkSync(temp);
}
for (const match of html.matchAll(/(?:src|href)="(\.\.?\/[^"]+)"/g)) {
  const target = join('showcase/quote-flow', match[1]);
  if (!existsSync(target)) errors.push('Broken local reference: ' + match[1]);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Quote Flow checks passed: semantics, motion preferences, concept disclosure, local references, and module syntax.');
