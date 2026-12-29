/**
 * Exposes which docs pages have a Ukrainian or French version, for the
 * language notice shown above each doc (src/components/LanguageNotice).
 *
 * Reads scripts/i18n-uk-docs.json:
 * - pages:        written in Ukrainian only (no English version yet)
 * - translations: English pages whose Ukrainian version is in i18n/uk
 *
 * French translations are the Markdown files under
 * i18n/fr/docusaurus-plugin-content-docs/current/ (same path as in docs/).
 */
import fs from 'node:fs';
import path from 'node:path';

const FR_DOCS_DIR = 'i18n/fr/docusaurus-plugin-content-docs/current';

function walkMarkdown(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdown(full, base);
    return /\.mdx?$/i.test(entry.name)
      ? [path.relative(base, full).split(path.sep).join('/')]
      : [];
  });
}

export function i18nStatusPlugin(context) {
  return {
    name: 'i18n-status',
    async contentLoaded({ actions }) {
      const listPath = path.join(context.siteDir, 'scripts/i18n-uk-docs.json');
      const { pages = [], translations = [] } = JSON.parse(
        fs.readFileSync(listPath, 'utf8'),
      );
      actions.setGlobalData({
        ukrainianOnly: pages,
        translated: translations.map((entry) => entry.page),
        frenchTranslated: walkMarkdown(path.join(context.siteDir, FR_DOCS_DIR)),
      });
    },
  };
}
