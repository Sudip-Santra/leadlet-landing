#!/usr/bin/env node
// Builds the folder to upload to Hostinger: `node deploy.mjs` -> build/ and leadlet-landing.zip.
//
// - Copies only the files the site serves (no README, LICENSE, .git or this script).
// - Sets each page's ?v= on styles.css and script.js to a hash of that file, so browsers
//   fetch the new CSS/JS after every change without anyone bumping the version by hand.
// - Warns about any local file a page or the stylesheet points to that doesn't exist.
// - Zips build/ (with .htaccess) for Hostinger's File Manager: upload the zip to public_html,
//   Extract, and overwrite.
//
// No dependencies: Node 18+ only. The zip uses the system `tar` (built into Windows 10+ and macOS).

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'build');
const ZIP = path.join(ROOT, 'leadlet-landing.zip');

// Everything the site serves. Add new top-level files or folders here.
const FILES = [
  '.htaccess',
  'index.html',
  '404.html',
  'privacy',
  'assets',
  'styles.css',
  'script.js',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'ba94c3cb7be1ce68e9f5b448284462b0.txt', // IndexNow key
];
const JUNK = new Set(['.DS_Store', 'Thumbs.db', 'desktop.ini']);

// 1. Fresh copy
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) {
  const from = path.join(ROOT, f);
  if (!existsSync(from)) throw new Error(`Missing: ${f}`);
  cpSync(from, path.join(OUT, f), { recursive: true, filter: (src) => !JUNK.has(path.basename(src)) });
}

// 2. Cache-busting versions from file contents
const hash = (f) => createHash('sha256').update(readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 10);
const versions = { 'styles.css': hash('styles.css'), 'script.js': hash('script.js') };
const pages = walk(OUT).filter((f) => f.endsWith('.html'));
for (const page of pages) {
  let html = readFileSync(page, 'utf8');
  for (const [file, v] of Object.entries(versions)) {
    html = html.replace(new RegExp(`(${file.replace('.', '\\.')})\\?v=[\\w.-]+`, 'g'), `$1?v=${v}`);
  }
  writeFileSync(page, html);
}

// 3. Broken local links
const missing = new Set();
const check = (from, ref) => {
  if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(ref) || ref === '') return;
  const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!clean) return;
  const target = clean.startsWith('/') ? path.join(OUT, clean) : path.join(path.dirname(from), clean);
  const ok = existsSync(target) && (!statSync(target).isDirectory() || existsSync(path.join(target, 'index.html')));
  // /privacy (no slash) is served by .htaccess from privacy/index.html
  if (!ok && !existsSync(path.join(target, 'index.html'))) missing.add(`${path.relative(OUT, from)} -> ${ref}`);
};
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) check(page, m[1].replace(/&amp;/g, '&'));
}
for (const css of walk(OUT).filter((f) => f.endsWith('.css'))) {
  for (const m of readFileSync(css, 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) check(css, m[1]);
}

// 4. Zip
rmSync(ZIP, { force: true });
let zipped = false;
try {
  // On Windows use the system bsdtar: Git Bash's GNU tar comes first on PATH and can't write zips.
  const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe') : 'tar';
  execFileSync(tar, ['-a', '-c', '-f', ZIP, '-C', OUT, '.'], { stdio: 'ignore' });
  zipped = existsSync(ZIP);
} catch {
  /* no bsdtar: upload build/ instead */
}

// Report
const files = walk(OUT);
const bytes = files.reduce((n, f) => n + statSync(f).size, 0);
const mb = (n) => (n / 1024 / 1024).toFixed(2) + ' MB';
console.log(`build/  ${files.length} files, ${mb(bytes)}`);
console.log(`styles.css?v=${versions['styles.css']}  script.js?v=${versions['script.js']}`);
if (zipped) console.log(`leadlet-landing.zip  ${mb(statSync(ZIP).size)}`);
else console.log('Zip skipped (no tar with zip support): upload the contents of build/ instead.');
if (missing.size) {
  console.log(`\nWarning: ${missing.size} link(s) point to files that don't exist:`);
  for (const m of missing) console.log('  ' + m);
  process.exitCode = 1;
}
console.log('\nUpload: Hostinger File Manager -> public_html -> upload leadlet-landing.zip -> Extract (overwrite).');
console.log('Keep .htaccess: it is a hidden file, so turn on "Show hidden files" if you upload build/ by hand.');

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)],
  );
}
