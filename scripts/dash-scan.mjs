#!/usr/bin/env node
// Dash scan (op #1946, rule E1 row 29): fails the build on an em dash (U+2014)
// or an en dash (U+2013) in the site's copy, written as the character or as an
// HTML entity (&mdash; &ndash; &#8212; &#8211; &#x2014; &#x2013;).
// A plain hyphen (U+002D) is NOT a dash and is never flagged.
//
// Usage: node scripts/dash-scan.mjs [dir ...]
//   default dirs: src/pages src/content src/data (relative to the repo root)
// Prints file:line:column for every hit and a summary line
// "X hits in Y files of Z scanned"; exits 1 on any hit, 0 when clean.
//
// The dash characters are built from char codes so this file carries none.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const EM = String.fromCharCode(0x2014);
const EN = String.fromCharCode(0x2013);

// One regex for the raw characters and every entity spelling (case-insensitive
// for the named and hex forms; a leading zero run is allowed in numeric forms).
export const DASH_RE = new RegExp(
  `[${EN}${EM}]|&(?:mdash|ndash);|&#0*(?:8212|8211);|&#[xX]0*(?:2014|2013);`,
  'gi',
);

export const TEXT_EXTS = new Set([
  '.astro', '.md', '.mdx', '.ts', '.tsx', '.js', '.mjs', '.jsx',
  '.json', '.yaml', '.yml', '.html', '.txt', '.css', '.svg',
]);

export const DEFAULT_DIRS = ['src/pages', 'src/content', 'src/data'];

export function walk(dir) {
  const out = [];
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.isFile() && TEXT_EXTS.has(extname(e.name).toLowerCase())) out.push(p);
  }
  return out.sort();
}

export function scanText(text) {
  const hits = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    DASH_RE.lastIndex = 0;
    let m;
    while ((m = DASH_RE.exec(line)) !== null) {
      hits.push({ line: i + 1, col: m.index + 1, match: m[0] });
    }
  });
  return hits;
}

export function scanDirs(dirs, root) {
  const files = dirs.flatMap((d) => walk(resolve(root, d)));
  const results = [];
  for (const f of files) {
    const hits = scanText(readFileSync(f, 'utf8'));
    if (hits.length) results.push({ file: relative(root, f).split('\\').join('/'), hits });
  }
  return { scanned: files.length, results };
}

function describe(match) {
  if (match === EM) return 'em dash';
  if (match === EN) return 'en dash';
  return `entity ${match}`;
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const args = process.argv.slice(2);
  const dirs = args.length ? args : DEFAULT_DIRS;
  for (const d of dirs) {
    const p = resolve(root, d);
    try {
      if (!statSync(p).isDirectory()) throw new Error();
    } catch {
      console.error(`dash-scan: not a directory: ${d}`);
      process.exit(2);
    }
  }
  const { scanned, results } = scanDirs(dirs, root);
  let total = 0;
  for (const r of results) {
    for (const h of r.hits) {
      console.log(`${r.file}:${h.line}:${h.col}: ${describe(h.match)}`);
      total += 1;
    }
  }
  console.log(`dash-scan: ${total} hits in ${results.length} files of ${scanned} scanned (${dirs.join(', ')})`);
  if (total > 0) {
    console.error('dash-scan: FAIL. Rewrite each flagged sentence with a comma, a period, "to" or parentheses (a plain hyphen is fine where a hyphen belongs).');
    process.exit(1);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
