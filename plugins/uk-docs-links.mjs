/**
 * Keep relative Markdown links working in the translated builds (uk, fr).
 *
 * Some pages have a translated file in
 * i18n/<locale>/docusaurus-plugin-content-docs/current/ (for uk: a copy of a
 * Ukrainian page, or a translation of an English one; for fr: a translation).
 * In that locale's build Docusaurus only knows the translated copy, so a
 * relative link such as `./волонтери.md` written in an untranslated page under
 * docs/ no longer resolves and the build fails with "broken links".
 *
 * This file provides:
 * - `ukDocsLocalePlugin`: a tiny Docusaurus plugin that records which locale
 *   is being built (Docusaurus builds the locales one after another).
 * - `remarkUkDocsLinks`: a remark plugin that, only in a translated locale's
 *   build and only for files under docs/, points links to a page that has a
 *   file in that locale at that file (as an `@site/...` path, which Docusaurus
 *   resolves to the right URL).
 *
 * The English build and the Markdown files themselves are not changed.
 *
 * The export names keep "Uk" for backwards compatibility with
 * docusaurus.config.js; both locales are handled.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LOCALE_ENV = 'FUCK_ECOFLOW_DOCS_LOCALE';
const DEFAULT_LOCALE = 'en';
const localeDocsDir = (locale) =>
  `i18n/${locale}/docusaurus-plugin-content-docs/current`;
const SITE_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export function ukDocsLocalePlugin(context) {
  process.env[LOCALE_ENV] = context.i18n.currentLocale;
  return { name: 'uk-docs-locale' };
}

function visitLinks(node, callback) {
  if (node.type === 'link' || node.type === 'definition') callback(node);
  if (node.children) {
    for (const child of node.children) visitLinks(child, callback);
  }
}

export function remarkUkDocsLinks({ siteDir = SITE_DIR } = {}) {
  const docsDir = path.join(siteDir, 'docs');

  return (tree, file) => {
    const locale = process.env[LOCALE_ENV];
    if (!locale || locale === DEFAULT_LOCALE) return;
    if (!file.path || !file.path.startsWith(`${docsDir}${path.sep}`)) return;
    const localeDir = localeDocsDir(locale);

    visitLinks(tree, (node) => {
      const url = node.url;
      if (!url || /^([a-z][a-z0-9+.-]*:|\/|#|@site\/)/i.test(url)) return;
      const match = /^([^?#]*)([?#].*)?$/.exec(url);
      const pathname = match[1];
      const suffix = match[2] ?? '';
      if (!/\.mdx?$/i.test(pathname)) return;

      let decoded = pathname;
      try {
        decoded = decodeURIComponent(pathname);
      } catch {
        return;
      }
      const target = path.resolve(path.dirname(file.path), decoded);
      const relative = path.relative(docsDir, target).split(path.sep).join('/');
      if (relative.startsWith('..')) return;
      if (!fs.existsSync(path.join(siteDir, localeDir, relative))) return;

      node.url = `@site/${localeDir}/${encodeURI(relative)}${suffix}`;
    });
  };
}
