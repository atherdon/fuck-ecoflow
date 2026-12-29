import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { makeTempDir, writeFiles, copyScripts, runScript } from './helpers.mjs';

const UK = 'i18n/uk/docusaurus-plugin-content-docs/current';

function fixture(t, files, list = {}) {
  const root = makeTempDir(t);
  copyScripts(root, ['check-i18n.mjs']);
  writeFiles(root, {
    'scripts/i18n-uk-docs.json': JSON.stringify(list),
    ...files,
  });
  return root;
}

function run(root) {
  return runScript(path.join(root, 'scripts', 'check-i18n.mjs'), [], {
    cwd: root,
  });
}

test('passes when uk files mirror docs pages and translations exist', (t) => {
  const root = fixture(
    t,
    {
      'docs/ua/page.md': 'a',
      'docs/en/page.mdx': 'b',
      [`${UK}/ua/page.md`]: 'a',
      [`${UK}/en/page.mdx`]: 'б',
      [`${UK}/notes.txt`]: 'not markdown, ignored',
    },
    {
      pages: ['ua/page.md'],
      translations: [{ page: 'en/page.mdx', from: null }],
    },
  );
  const res = run(root);
  assert.equal(res.status, 0, res.stderr);
  assert.match(
    res.stdout,
    /i18n structure OK: 2 uk file\(s\), 1 translation\(s\)\./,
  );
});

test('passes for a repo without any uk files or list entries', (t) => {
  const root = fixture(t, { 'docs/a.md': 'a' });
  const res = run(root);
  assert.equal(res.status, 0, res.stderr);
  assert.match(
    res.stdout,
    /i18n structure OK: 0 uk file\(s\), 0 translation\(s\)\./,
  );
});

test('reports orphan uk files that have no page in docs/', (t) => {
  const root = fixture(t, {
    'docs/a.md': 'a',
    [`${UK}/a.md`]: 'a',
    [`${UK}/nested/orphan.md`]: 'x',
  });
  const res = run(root);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /- orphan uk file \(no docs\/nested\/orphan\.md, so it is never published\): i18n\/uk\/docusaurus-plugin-content-docs\/current\/nested\/orphan\.md/,
  );
  assert.match(res.stderr, /1 i18n problem\(s\) found\./);
});

test('reports translations missing the English page or the Ukrainian file', (t) => {
  const root = fixture(
    t,
    {
      'docs/en/has-uk.md': 'a',
      [`${UK}/en/has-uk.md`]: 'а',
      [`${UK}/en/no-en.md`]: 'б',
    },
    {
      translations: [
        { page: 'en/has-uk.md' },
        { page: 'en/no-uk.md' },
        { page: 'en/no-en.md' },
      ],
    },
  );
  writeFiles(root, { 'docs/en/no-uk.md': 'c' });
  const res = run(root);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /translation without Ukrainian file: i18n\/uk\/docusaurus-plugin-content-docs\/current\/en\/no-uk\.md/,
  );
  assert.match(
    res.stderr,
    /translation without English page: docs\/en\/no-en\.md/,
  );
  assert.match(res.stderr, /orphan uk file \(no docs\/en\/no-en\.md/);
  assert.match(res.stderr, /3 i18n problem\(s\) found\./);
});

test('reports a page listed both as a uk-only copy and as a translation', (t) => {
  const root = fixture(
    t,
    { 'docs/both.md': 'a', [`${UK}/both.md`]: 'а' },
    { pages: ['both.md'], translations: [{ page: 'both.md' }] },
  );
  const res = run(root);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /listed both in "pages" and "translations": both\.md/,
  );
});

const FR = 'i18n/fr/docusaurus-plugin-content-docs/current';

test('passes when fr files mirror docs pages', (t) => {
  const root = fixture(t, {
    'docs/intro.md': 'a',
    'docs/glossary.md': 'b',
    [`${FR}/intro.md`]: 'Commencer ici',
    [`${FR}/glossary.md`]: 'Glossaire',
  });
  const res = run(root);
  assert.equal(res.status, 0, res.stderr);
  assert.match(
    res.stdout,
    /i18n structure OK: 0 uk file\(s\), 0 translation\(s\), 2 fr file\(s\)\./,
  );
});

test('reports orphan fr files that have no page in docs/', (t) => {
  const root = fixture(t, {
    'docs/intro.md': 'a',
    [`${FR}/intro.md`]: 'Commencer ici',
    [`${FR}/team/orphan.mdx`]: 'x',
  });
  const res = run(root);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /- orphan fr file \(no docs\/team\/orphan\.mdx, so it is never published\): i18n\/fr\/docusaurus-plugin-content-docs\/current\/team\/orphan\.mdx/,
  );
  assert.match(res.stderr, /1 i18n problem\(s\) found\./);
});

test('reports orphan uk and fr files together', (t) => {
  const root = fixture(t, {
    'docs/a.md': 'a',
    [`${UK}/gone.md`]: 'x',
    [`${FR}/gone.md`]: 'x',
  });
  const res = run(root);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /orphan uk file/);
  assert.match(res.stderr, /orphan fr file/);
  assert.match(res.stderr, /2 i18n problem\(s\) found\./);
});
