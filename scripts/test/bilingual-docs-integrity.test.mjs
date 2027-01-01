// Read-only integrity checks for the current English and Ukrainian docs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sidebars from '../../sidebars.js';
import config from '../../docusaurus.config.js';

const require = createRequire(import.meta.url);
const {
  parseFileContentFrontMatter,
} = require('@docusaurus/utils/lib/markdownUtils.js');
const {
  DefaultNumberPrefixParser,
  stripNumberPrefix,
  stripPathNumberPrefixes,
} = require('@docusaurus/plugin-content-docs/lib/numberPrefix.js');
const getSlug = require('@docusaurus/plugin-content-docs/lib/slug.js').default;

const root = fileURLToPath(new URL('../../', import.meta.url));
const enRoot = 'docs';
const ukRoot = 'i18n/uk/docusaurus-plugin-content-docs/current';
const absolute = (relative) => path.join(root, relative);
const read = (relative) => fs.readFileSync(absolute(relative), 'utf8');
const readJson = (relative) => JSON.parse(read(relative));
const nonEmpty = (value) => typeof value === 'string' && value.trim() !== '';
const normalizeSlug = (slug) => decodeURI(slug).replace(/\/+$/, '') || '/';

function walk(relative) {
  if (!fs.existsSync(absolute(relative))) return [];
  return fs
    .readdirSync(absolute(relative), { withFileTypes: true })
    .flatMap((entry) => {
      const child = path.posix.join(relative, entry.name);
      return entry.isDirectory() ? walk(child) : [child];
    })
    .sort();
}

function filesUnder(base, pattern) {
  return walk(base)
    .map((file) => path.posix.relative(base, file))
    .filter((file) => pattern.test(file));
}

function assertNoProblems(problems) {
  assert.deepEqual(problems, [], problems.join('\n'));
}

function duplicates(values) {
  const seen = new Set();
  const repeated = new Set();
  for (const value of values) {
    if (seen.has(value)) repeated.add(value);
    seen.add(value);
  }
  return [...repeated];
}

function loadPages(base) {
  return new Map(
    filesUnder(base, /\.mdx?$/i).map((file) => [
      file,
      { file, raw: read(base + '/' + file).replace(/^\uFEFF/, '') },
    ]),
  );
}

const { pages, translations } = readJson('scripts/i18n-uk-docs.json');
const english = loadPages(enRoot);
const ukrainian = loadPages(ukRoot);
const locales = [
  { name: 'en', base: enRoot, pages: english },
  { name: 'uk', base: ukRoot, pages: ukrainian },
];

function parse(page) {
  if (!page.parsed) page.parsed = parseFileContentFrontMatter(page.raw);
  return page.parsed;
}

function metadata(file, frontMatter) {
  const sourceDirName = path.posix.dirname(file);
  const filename = path.posix.basename(file, path.posix.extname(file));
  const prefixes = frontMatter.parse_number_prefixes !== false;
  const baseID =
    frontMatter.id ??
    (prefixes
      ? stripNumberPrefix(filename, DefaultNumberPrefixParser)
      : filename);
  let directory = '';
  if (sourceDirName !== '.') {
    directory = prefixes
      ? stripPathNumberPrefixes(sourceDirName, DefaultNumberPrefixParser)
      : sourceDirName;
  }
  const slug = getSlug({
    baseID,
    source: file,
    sourceDirName,
    frontMatterSlug: frontMatter.slug,
    stripDirNumberPrefixes: prefixes,
    numberPrefixParser: DefaultNumberPrefixParser,
  });
  return {
    id: [directory, baseID].filter(Boolean).join('/'),
    slug: normalizeSlug(slug),
  };
}

// An untranslated page falls back to the default-locale document.
function localeDocs(locale) {
  return new Map(
    [...english].map(([file, original]) => {
      const base = parse(original).frontMatter;
      const translated =
        locale === 'uk' && ukrainian.has(file)
          ? parse(ukrainian.get(file)).frontMatter
          : {};
      const frontMatter = { ...base, ...translated };
      return [file, { file, frontMatter, ...metadata(file, frontMatter) }];
    }),
  );
}

function collectSidebar(items, result = []) {
  for (const item of items) {
    const entry = typeof item === 'string' ? { type: 'doc', id: item } : item;
    result.push(entry);
    if (Array.isArray(entry.items)) collectSidebar(entry.items, result);
  }
  return result;
}

test('site serves English by default, Ukrainian, and French, with a language switcher', () => {
  assert.equal(config.i18n.defaultLocale, 'en');
  assert.deepEqual([...config.i18n.locales].sort(), ['en', 'fr', 'uk']);
  assert.equal(config.i18n.localeConfigs.en.htmlLang, 'en-US');
  assert.equal(config.i18n.localeConfigs.uk.htmlLang, 'uk-UA');
  assert.equal(config.i18n.localeConfigs.fr.htmlLang, 'fr-FR');
  assert.ok(
    config.themeConfig.navbar.items.some(
      (item) => item.type === 'localeDropdown',
    ),
  );
  assert.equal(
    config.presets.find(([name]) => name === 'classic')[1].docs.sidebarPath,
    './sidebars.js',
  );
});

test('Ukrainian manifest lists every localized page exactly once', () => {
  const listed = [...pages, ...translations.map((entry) => entry.page)];
  assert.ok(pages.length > 0 && translations.length > 0);
  assert.deepEqual(duplicates(listed), []);
  const problems = [];
  for (const file of listed) {
    if (
      !nonEmpty(file) ||
      !/\.mdx?$/i.test(file) ||
      path.posix.isAbsolute(file) ||
      path.posix.normalize(file) !== file ||
      file.startsWith('../')
    ) {
      problems.push('invalid manifest path: ' + file);
    }
    if (!english.has(file)) problems.push('missing ' + enRoot + '/' + file);
    if (!ukrainian.has(file)) problems.push('missing ' + ukRoot + '/' + file);
  }
  assert.deepEqual([...ukrainian.keys()].sort(), [...listed].sort());
  assertNoProblems(problems);
});

test('front matter in both locales is valid and uses the expected field types', () => {
  const problems = [];
  for (const locale of locales) {
    for (const page of locale.pages.values()) {
      try {
        if (
          /^---\r?\n/.test(page.raw) &&
          !/^---\r?\n(?:[\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/.test(page.raw)
        ) {
          throw new Error('unterminated front matter');
        }
        const { frontMatter, content } = parse(page);
        assert.ok(
          frontMatter &&
            typeof frontMatter === 'object' &&
            !Array.isArray(frontMatter),
          'front matter must be a mapping',
        );
        assert.ok(nonEmpty(content), 'page content is empty');
        for (const field of [
          'title',
          'description',
          'sidebar_label',
          'slug',
          'id',
        ]) {
          if (field in frontMatter) {
            assert.ok(
              nonEmpty(frontMatter[field]),
              field + ' must be a non-empty string',
            );
          }
        }
        if ('sidebar_position' in frontMatter) {
          assert.ok(
            Number.isFinite(frontMatter.sidebar_position),
            'sidebar_position must be a finite number',
          );
        }
        for (const field of ['draft', 'unlisted']) {
          if (field in frontMatter) {
            assert.equal(typeof frontMatter[field], 'boolean', field);
          }
        }
        if ('tags' in frontMatter) {
          assert.ok(
            Array.isArray(frontMatter.tags) &&
              frontMatter.tags.every(
                (tag) => nonEmpty(tag) || (tag && nonEmpty(tag.label)),
              ),
            'tags must be an array of non-empty tags',
          );
        }
      } catch (error) {
        problems.push(locale.base + '/' + page.file + ': ' + error.message);
      }
    }
  }
  assertNoProblems(problems);
});

test('localized pages preserve routing metadata and publication status', () => {
  const problems = [];
  const en = localeDocs('en');
  const uk = localeDocs('uk');
  for (const file of ukrainian.keys()) {
    if (!english.has(file)) {
      problems.push('orphan Ukrainian page: ' + file);
      continue;
    }
    for (const field of ['id', 'slug']) {
      if (en.get(file)[field] !== uk.get(file)[field]) {
        problems.push(file + ': ' + field + ' differs');
      }
    }
    for (const field of ['draft', 'unlisted', 'sidebar_position']) {
      if (en.get(file).frontMatter[field] !== uk.get(file).frontMatter[field]) {
        problems.push(file + ': ' + field + ' differs');
      }
    }
  }
  assertNoProblems(problems);
});

test('copied Ukrainian pages preserve the original front matter', () => {
  const problems = [];
  for (const file of pages) {
    const original = english.get(file);
    const copy = ukrainian.get(file);
    if (!original || !copy) {
      problems.push('missing copied page: ' + file);
      continue;
    }
    try {
      assert.deepEqual(parse(copy).frontMatter, parse(original).frontMatter);
    } catch {
      problems.push(file + ': Ukrainian copy has different front matter');
    }
  }
  assertNoProblems(problems);
});

test('document ids and published URLs are unique in both locales', () => {
  for (const locale of ['en', 'uk']) {
    const docs = [...localeDocs(locale).values()];
    const published = docs.filter((doc) => !doc.frontMatter.draft);
    assert.ok(published.length > 0);
    assert.deepEqual(duplicates(docs.map((doc) => doc.id)), [], locale);
    assert.deepEqual(
      duplicates(published.map((doc) => doc.slug)),
      [],
      locale + ': duplicate document URLs',
    );
  }
});

test('sidebar entries and autogenerated folders resolve to existing content', () => {
  const problems = [];
  for (const locale of ['en', 'uk']) {
    const ids = new Set([...localeDocs(locale).values()].map((doc) => doc.id));
    for (const [name, items] of Object.entries(sidebars)) {
      assert.ok(Array.isArray(items), name + ' must be an array');
      for (const entry of collectSidebar(items)) {
        const where = locale + ': ' + name;
        if (entry.type === 'doc' || entry.type === 'ref') {
          if (!ids.has(entry.id)) {
            problems.push(where + ': unknown document ' + entry.id);
          }
        } else if (entry.type === 'autogenerated') {
          const dir = entry.dirName.replace(/\/+$/, '');
          if (
            !fs.existsSync(absolute(path.posix.join(enRoot, dir))) ||
            ![...english.keys()].some(
              (file) => dir === '.' || file.startsWith(dir + '/'),
            )
          ) {
            problems.push(where + ': empty or missing folder ' + dir);
          }
        } else if (entry.type === 'category') {
          if (!nonEmpty(entry.label) || !Array.isArray(entry.items)) {
            problems.push(where + ': category needs a label and items');
          }
          if (entry.link?.type === 'doc' && !ids.has(entry.link.id)) {
            problems.push(
              where + ': unknown category document ' + entry.link.id,
            );
          }
        } else if (entry.type !== 'link') {
          problems.push(where + ': unsupported sidebar item ' + entry.type);
        }
      }
    }
  }
  assertNoProblems(problems);
});

test('sidebar does not explicitly list the same document twice', () => {
  for (const [name, items] of Object.entries(sidebars)) {
    const entries = collectSidebar(items);
    const ids = entries.flatMap((entry) => {
      if (entry.type === 'doc') return [entry.id];
      if (entry.type === 'category' && entry.link?.type === 'doc') {
        return [entry.link.id];
      }
      return [];
    });
    assert.deepEqual(duplicates(ids), [], name);
  }
});

test('category metadata files are valid and point to existing documents', () => {
  const problems = [];
  for (const locale of locales) {
    const ids = new Set(
      [...localeDocs(locale.name).values()].map((doc) => doc.id),
    );
    for (const file of filesUnder(locale.base, /(?:^|\/)_category_\.json$/)) {
      const name = locale.base + '/' + file;
      try {
        const category = readJson(name);
        assert.ok(
          category && typeof category === 'object' && !Array.isArray(category),
        );
        if ('label' in category) assert.ok(nonEmpty(category.label), 'label');
        if ('position' in category) {
          assert.ok(Number.isFinite(category.position), 'position');
        }
        if ('collapsed' in category) {
          assert.equal(typeof category.collapsed, 'boolean', 'collapsed');
        }
        if (category.link?.type === 'doc') {
          assert.ok(
            ids.has(category.link.id),
            'unknown doc ' + category.link.id,
          );
        }
      } catch (error) {
        problems.push(name + ': ' + error.message);
      }
    }
  }
  assertNoProblems(problems);
});

test('navbar and footer documentation links resolve in both locales', () => {
  const targets = [];
  function collect(value) {
    if (Array.isArray(value)) {
      value.forEach(collect);
    } else if (value && typeof value === 'object') {
      for (const field of ['to', 'href']) {
        if (
          typeof value[field] === 'string' &&
          /^\/docs(?:\/|$)/.test(value[field])
        ) {
          targets.push(value[field]);
        }
      }
      collect(value.items);
      collect(value.links);
    }
  }
  collect(config.themeConfig.navbar);
  collect(config.themeConfig.footer);
  assert.ok(targets.length > 0);
  const problems = [];
  for (const locale of ['en', 'uk']) {
    const slugs = new Set(
      [...localeDocs(locale).values()]
        .filter((doc) => !doc.frontMatter.draft)
        .map((doc) => doc.slug),
    );
    for (const target of targets) {
      const slug = normalizeSlug(
        target.replace(/^\/docs/, '').split(/[?#]/)[0],
      );
      if (!slugs.has(slug)) problems.push(locale + ': ' + target);
    }
  }
  assertNoProblems(problems);
});

test('Ukrainian interface translation files contain message entries', () => {
  const problems = [];
  const files = walk('i18n/uk').filter(
    (file) =>
      file.endsWith('.json') &&
      (file === 'i18n/uk/code.json' || file.split('/').length === 4),
  );
  assert.ok(files.includes('i18n/uk/code.json'));
  assert.ok(
    files.includes('i18n/uk/docusaurus-plugin-content-docs/current.json'),
  );
  for (const file of files) {
    for (const [key, value] of Object.entries(readJson(file))) {
      if (
        !value ||
        typeof value !== 'object' ||
        typeof value.message !== 'string'
      ) {
        problems.push(file + ': ' + key + ' needs a string message');
      }
    }
  }
  assertNoProblems(problems);
});

test('explicit sidebar labels have Ukrainian translation entries', () => {
  const problems = [];
  const messages = readJson(
    'i18n/uk/docusaurus-plugin-content-docs/current.json',
  );
  let checked = 0;
  for (const [sidebar, items] of Object.entries(sidebars)) {
    for (const entry of collectSidebar(items)) {
      if (
        (entry.type !== 'doc' && entry.type !== 'category') ||
        !entry.label ||
        entry.translatable === false
      ) {
        continue;
      }
      const key =
        'sidebar.' +
        sidebar +
        '.' +
        entry.type +
        '.' +
        (entry.key ?? entry.label);
      checked += 1;
      if (!nonEmpty(messages[key]?.message)) problems.push('missing ' + key);
    }
  }
  assert.ok(checked > 0);
  assertNoProblems(problems);
});
