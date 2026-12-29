#!/usr/bin/env node
/**
 * Structural checks for the translated docs locales: Ukrainian (uk) and
 * French (fr).
 *
 * For every locale in i18n/ (uk, fr):
 * 1. Every Markdown file under i18n/<locale>/docusaurus-plugin-content-docs/current/
 *    has a page at the same path in docs/. Docusaurus silently ignores a
 *    translated file without one, so its text would never be published.
 *
 * For Ukrainian (scripts/i18n-uk-docs.json):
 * 2. Every entry in "translations" has both the English page in docs/ and its
 *    Ukrainian file in i18n/uk/.
 * 3. A page is not listed both as a Ukrainian-only copy ("pages") and as a
 *    translation.
 *
 * French pages are translations only: untranslated pages fall back to docs/,
 * and the Ukrainian-only pages are not copied into i18n/fr.
 *
 * Run with: npm run check:i18n (also runs `npm run i18n:sync-uk -- --check`).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsRoot = path.join(root, 'docs');
const localeRoot = (locale) =>
  path.join(root, 'i18n', locale, 'docusaurus-plugin-content-docs/current');
const ukRoot = localeRoot('uk');
const { pages = [], translations = [] } = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts/i18n-uk-docs.json'), 'utf8'),
);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.mdx?$/i.test(entry.name) ? [full] : [];
  });
}

const problems = [];

function checkOrphans(locale) {
  const dir = localeRoot(locale);
  const files = walk(dir);
  for (const file of files) {
    const relative = path.relative(dir, file).split(path.sep).join('/');
    if (!fs.existsSync(path.join(docsRoot, relative))) {
      problems.push(
        `orphan ${locale} file (no docs/${relative}, so it is never published): ${path.relative(root, file)}`,
      );
    }
  }
  return files.length;
}

checkOrphans('uk');

const listed = new Set(pages);
for (const { page } of translations) {
  if (!fs.existsSync(path.join(docsRoot, page))) {
    problems.push(`translation without English page: docs/${page}`);
  }
  if (!fs.existsSync(path.join(ukRoot, page))) {
    problems.push(
      `translation without Ukrainian file: ${path.relative(root, path.join(ukRoot, page))}`,
    );
  }
  if (listed.has(page)) {
    problems.push(`listed both in "pages" and "translations": ${page}`);
  }
}

const otherLocales = fs.existsSync(path.join(root, 'i18n'))
  ? fs
      .readdirSync(path.join(root, 'i18n'), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== 'uk')
      .map((entry) => entry.name)
      .sort()
  : [];
const otherCounts = otherLocales.map(
  (locale) => `${checkOrphans(locale)} ${locale} file(s)`,
);

if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join('\n'));
  console.error(`\n${problems.length} i18n problem(s) found.`);
  process.exit(1);
}
console.log(
  `i18n structure OK: ${walk(ukRoot).length} uk file(s), ${translations.length} translation(s)${
    otherCounts.length ? `, ${otherCounts.join(', ')}` : ''
  }.`,
);
