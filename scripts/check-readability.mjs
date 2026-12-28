#!/usr/bin/env node
/**
 * Readability audit for long docs pages.
 *
 * Scans Markdown/MDX pages in docs/ (and their Ukrainian counterparts in
 * i18n/uk/docusaurus-plugin-content-docs/current/) and scores how hard each
 * page is to scan and read:
 *
 *   - length: words of prose on the page
 *   - walls of text: paragraphs longer than 80 words
 *   - low heading density: long stretches of content without a heading
 *   - bare URLs: raw https:// links instead of labeled Markdown links
 *   - image runs: many images in a row with no text between them
 *   - structure: long pages with no lists, tables or callouts
 *
 * Usage:
 *   node scripts/check-readability.mjs            # ranked table
 *   node scripts/check-readability.mjs --json     # machine-readable
 *   node scripts/check-readability.mjs --top 30   # only the worst 30
 *   node scripts/check-readability.mjs --details docs/charging-station/inspiration/readme.md
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const roots = [
  ['en', path.join(root, 'docs')],
  ['uk', path.join(root, 'i18n/uk/docusaurus-plugin-content-docs/current')],
];
const SKIP = new Set(['docs/pages-index.md']);

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.mdx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

const words = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

export function analyze(text) {
  const lines = text.replace(/\r/g, '').split('\n');
  let i = 0;
  if (lines[0] === '---') {
    i = 1;
    while (i < lines.length && lines[i] !== '---') i++;
    i++;
  }
  const body = lines.slice(i);

  let inCode = false;
  let inDetails = false;
  let inComment = false;
  const blocks = []; // {type, text, line}
  let para = [];
  let paraStart = 0;
  const flush = () => {
    if (para.length)
      blocks.push({ type: 'para', text: para.join(' '), line: paraStart });
    para = [];
  };

  let headings = 0;
  let images = 0;
  let bareUrls = 0;
  let tables = 0;
  let lists = 0;
  let callouts = 0;
  let sinceHeading = 0;
  let longestStretch = 0;
  let imageRun = 0;
  let inGallery = false;
  let longestImageRun = 0;
  let contentLines = 0;

  body.forEach((raw, idx) => {
    const line = raw.trim();
    if (/^(```|~~~)/.test(line)) {
      flush();
      inCode = !inCode;
      return;
    }
    if (inCode) return;
    if (inComment) {
      if (line.includes('-->')) inComment = false;
      return; // hidden HTML comments are not shown on the page
    }
    if (line.startsWith('<!--')) {
      flush();
      if (!line.includes('-->')) inComment = true;
      return;
    }
    if (/<details/i.test(line)) inDetails = true;
    if (inDetails) {
      if (/<\/details>/i.test(line)) inDetails = false;
      return; // archived original text is not scored
    }
    if (/^import\s/.test(line)) return;

    if (/^#{1,6}\s/.test(line)) {
      flush();
      headings++;
      longestStretch = Math.max(longestStretch, sinceHeading);
      sinceHeading = 0;
      imageRun = 0;
      return;
    }
    if (line === '') {
      flush();
      return;
    }
    contentLines++;
    sinceHeading++;

    if (/^<div[^>]*gallery/i.test(line)) inGallery = true;
    if (inGallery && /^<\/div>/i.test(line)) {
      inGallery = false;
      imageRun = 0;
      return;
    }
    const isImage = /^!\[/.test(line) || /^<img\b/i.test(line);
    if (isImage) {
      flush();
      images++;
      // Photos laid out in a gallery grid are side by side, not a long scroll.
      if (!inGallery) imageRun++;
      longestImageRun = Math.max(longestImageRun, imageRun);
      return;
    }
    if (/^<\/?(div|figure|figcaption|span|p|section)\b/i.test(line)) return;
    imageRun = 0;

    if (/^\|/.test(line)) {
      flush();
      if (!/^\|[\s:|-]+\|$/.test(line)) tables++;
      return;
    }
    if (/^([-*+]|\d+[.)])\s/.test(line)) {
      flush();
      lists++;
      return;
    }
    if (/^:::/.test(line)) {
      flush();
      callouts++;
      return;
    }
    // bare URLs: http(s) not inside a markdown link/image or autolink <...>
    const stripped = line
      .replace(/!?\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/<https?:[^>]+>/g, '')
      .replace(/`[^`]*`/g, '');
    bareUrls += (stripped.match(/https?:\/\/\S+/g) || []).length;

    if (!para.length) paraStart = i + idx + 1;
    para.push(line.replace(/^>\s?/, ''));
  });
  flush();
  longestStretch = Math.max(longestStretch, sinceHeading);

  const paras = blocks.filter((b) => b.type === 'para');
  const allWords = words(
    body
      .filter((l) => !/^\s*!\[/.test(l))
      .join('\n')
      .replace(/\]\([^)]*\)/g, ']'),
  );
  const longParas = paras
    .map((b) => ({
      line: b.line,
      words: words(b.text),
      preview: b.text.slice(0, 90),
    }))
    .filter((p) => p.words > 80);
  const longestPara = paras.reduce((m, b) => Math.max(m, words(b.text)), 0);

  const structured = lists + tables + Math.floor(callouts / 2);
  const score =
    Math.min(allWords / 150, 12) +
    longParas.length * 3 +
    (longestPara > 120 ? 2 : 0) +
    (longestStretch > 40 ? Math.min((longestStretch - 40) / 15, 6) : 0) +
    bareUrls * 1.5 +
    (longestImageRun >= 4 ? Math.min(longestImageRun * 0.75, 12) : 0) +
    (allWords > 500 && structured < 5 ? 4 : 0);

  return {
    words: allWords,
    lines: body.length,
    headings,
    images,
    bareUrls,
    listItems: lists,
    tableRows: tables,
    callouts: Math.floor(callouts / 2),
    longestPara,
    longParas,
    longestStretch,
    longestImageRun,
    score: Math.round(score * 10) / 10,
  };
}

function main() {
  const results = [];
  for (const [locale, dir] of roots) {
    for (const file of walk(dir)) {
      const rel = path.relative(root, file).split(path.sep).join('/');
      if (SKIP.has(rel)) continue;
      results.push({
        locale,
        file: rel,
        ...analyze(fs.readFileSync(file, 'utf8')),
      });
    }
  }
  results.sort((a, b) => b.score - a.score || b.words - a.words);

  const details = opt('--details');
  if (details) {
    const hit = results.find(
      (r) => r.file === details || r.file.endsWith(details),
    );
    console.log(JSON.stringify(hit ?? { error: 'not found' }, null, 2));
    return;
  }
  const top = Number(opt('--top', results.length));
  const shown = results.slice(0, top);
  if (flag('--json')) {
    console.log(JSON.stringify(shown, null, 2));
    return;
  }
  const pad = (s, n) => String(s).padEnd(n);
  console.log(
    pad('score', 6) +
      pad('words', 7) +
      pad('heads', 6) +
      pad('imgs', 6) +
      pad('imgRun', 7) +
      pad('bare', 5) +
      pad('longP', 6) +
      pad('maxP', 6) +
      pad('stretch', 8) +
      'file',
  );
  for (const r of shown) {
    console.log(
      pad(r.score, 6) +
        pad(r.words, 7) +
        pad(r.headings, 6) +
        pad(r.images, 6) +
        pad(r.longestImageRun, 7) +
        pad(r.bareUrls, 5) +
        pad(r.longParas.length, 6) +
        pad(r.longestPara, 6) +
        pad(r.longestStretch, 8) +
        r.file,
    );
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname)
) {
  main();
}
