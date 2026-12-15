#!/usr/bin/env node
// Selftest for scripts/dash-scan.mjs. Plants files in a temp folder and runs the
// real script on them as a child process, so the exit code is tested too.
// Dash characters are built from char codes so this file carries none.

import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { scanText } from './dash-scan.mjs';

const EM = String.fromCharCode(0x2014);
const EN = String.fromCharCode(0x2013);
const SCRIPT = resolve(dirname(fileURLToPath(import.meta.url)), 'dash-scan.mjs');

let failed = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (e) {
    failed += 1;
    console.log(`FAIL ${name}\n     ${e.message}`);
  }
}

function runOn(files) {
  const dir = mkdtempSync(join(tmpdir(), 'dash-scan-'));
  try {
    const sub = join(dir, 'planted');
    mkdirSync(sub);
    for (const [name, body] of Object.entries(files)) writeFileSync(join(sub, name), body, 'utf8');
    const r = spawnSync(process.execPath, [SCRIPT, sub], { encoding: 'utf8' });
    return { code: r.status, out: r.stdout + r.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const CLEAN = [
  '---',
  'title: "A clean post - with a spaced hyphen"',
  '---',
  'A well-known, 90-day plan for a two-person team: pages 3-5, re-check, e-mail.',
  '<p class="mt-4 x--y">Plain hyphens -- even doubled -- are not dashes.</p>',
  'Smart quotes are fine: ‘single’ and “double”. Minus sign − is not a dash.',
  '',
].join('\n');

test('clean file with plain hyphens passes (exit 0, 0 hits)', () => {
  const r = runOn({ 'clean.md': CLEAN });
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /0 hits in 0 files of 1 scanned/);
});

test('planted em dash fails with file:line:column', () => {
  const r = runOn({ 'clean.md': CLEAN, 'em.astro': `<p>one</p>\n<p>Fast${EM}and cheap</p>\n` });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /em\.astro:2:8: em dash/);
  assert.match(r.out, /1 hits in 1 files of 2 scanned/);
});

test('planted en dash fails', () => {
  const r = runOn({ 'en.md': `Hours 9${EN}5\n` });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /en\.md:1:8: en dash/);
});

test('planted entity fails (every spelling)', () => {
  const r = runOn({ 'ent.ts': 'const a = "x &mdash; y";\n' });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /ent\.ts:1:14: entity &mdash;/);
  for (const ent of ['&mdash;', '&ndash;', '&MDash;', '&#8212;', '&#8211;', '&#x2014;', '&#X2013;', '&#x02014;', '&#08212;']) {
    assert.equal(scanText(`a ${ent} b`).length, 1, `not caught: ${ent}`);
  }
});

test('counts every hit on a line and across files', () => {
  const r = runOn({ 'a.md': `x${EM}y${EN}z &ndash;\n`, 'b.md': `q${EM}\n`, 'c.md': 'plain - text\n' });
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /4 hits in 2 files of 3 scanned/);
});

test('non-text files are skipped', () => {
  const r = runOn({ 'img.png': `binary${EM}`, 'ok.md': 'fine\n' });
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /of 1 scanned/);
});

test('missing directory exits 2, not 0', () => {
  const r = spawnSync(process.execPath, [SCRIPT, 'no/such/dir'], { encoding: 'utf8' });
  assert.equal(r.status, 2);
});

console.log(failed ? `dash-scan selftest: ${failed} FAILED` : 'dash-scan selftest: all passed');
process.exit(failed ? 1 : 0);
