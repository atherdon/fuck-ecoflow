import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  scriptsDir,
  makeTempDir,
  writeFiles,
  copyScripts,
  runScript,
} from './helpers.mjs';

const UK = 'i18n/uk/docusaurus-plugin-content-docs/current';

function fixture(t, files, list) {
  const root = makeTempDir(t);
  copyScripts(root, ['sync-uk-docs.mjs']);
  writeFiles(root, {
    'scripts/i18n-uk-docs.json': JSON.stringify(list),
    ...files,
  });
  return root;
}

function run(root, args = []) {
  return runScript(path.join(root, 'scripts', 'sync-uk-docs.mjs'), args, {
    cwd: root,
  });
}

const read = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('copies listed Ukrainian pages into the uk locale', (t) => {
  const root = fixture(
    t,
    { 'docs/ua/сторінка.md': '# Привіт\n', 'docs/other/page.md': '# Інша\n' },
    { pages: ['ua/сторінка.md', 'other/page.md'] },
  );
  const res = run(root);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Copied 2 Ukrainian page\(s\)/);
  assert.equal(read(root, `${UK}/ua/сторінка.md`), '# Привіт\n');
  assert.equal(read(root, `${UK}/other/page.md`), '# Інша\n');
});

test('rewrites relative image paths so they still point into docs/', (t) => {
  const root = fixture(
    t,
    {
      'docs/ua/pic.png': 'x',
      'docs/shared/logo.png': 'x',
      'docs/ua/page.md':
        '![a](./pic.png)\n![b](../shared/logo.png)\n![c](/img/root.png)\n![d](https://example.com/x.png)\n![e](./missing.png)\n![f](./pic.png "title")\n',
    },
    { pages: ['ua/page.md'] },
  );
  assert.equal(run(root).status, 0);
  assert.equal(
    read(root, `${UK}/ua/page.md`),
    [
      '![a](../../../../../docs/ua/pic.png)',
      '![b](../../../../../docs/shared/logo.png)',
      '![c](/img/root.png)',
      '![d](https://example.com/x.png)',
      '![e](./missing.png)',
      '![f](../../../../../docs/ua/pic.png "title")',
      '',
    ].join('\n'),
  );
});

test('wraps rewritten image paths containing spaces in angle brackets', (t) => {
  const root = fixture(
    t,
    {
      'docs/ua/image 1.png': 'x',
      'docs/ua/page.md': '![a](<./image 1.png>)\n',
    },
    { pages: ['ua/page.md'] },
  );
  run(root);
  assert.equal(
    read(root, `${UK}/ua/page.md`),
    '![a](<../../../../../docs/ua/image 1.png>)\n',
  );
});

test('rewrites links to docs-only pages but keeps links to pages with a uk file', (t) => {
  const root = fixture(
    t,
    {
      'docs/ua/page.md':
        '[listed](./other.md)\n[translated](../en/translated.md)\n[english](../en/only.md#part)\n[web](https://example.com/a.md)\n[anchor](#top)\n[img-not-link](../en/only.md)\n',
      'docs/ua/other.md': 'other',
      'docs/en/translated.md': 'translated',
      'docs/en/only.md': 'only',
      [`${UK}/en/translated.md`]: 'переклад',
    },
    { pages: ['ua/page.md', 'ua/other.md'] },
  );
  run(root);
  const out = read(root, `${UK}/ua/page.md`);
  assert.match(out, /\[listed\]\(\.\/other\.md\)/);
  assert.match(out, /\[translated\]\(\.\.\/en\/translated\.md\)/);
  assert.match(
    out,
    /\[english\]\(\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/docs\/en\/only\.md#part\)/,
  );
  assert.match(out, /\[web\]\(https:\/\/example\.com\/a\.md\)/);
  assert.match(out, /\[anchor\]\(#top\)/);
});

test('--check passes when copies are up to date and writes nothing', (t) => {
  const root = fixture(
    t,
    { 'docs/ua/page.md': 'текст\n' },
    { pages: ['ua/page.md'] },
  );
  run(root);
  const before = fs.statSync(path.join(root, UK, 'ua/page.md')).mtimeMs;
  const res = run(root, ['--check']);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /All 1 uk copies are up to date\./);
  assert.equal(fs.statSync(path.join(root, UK, 'ua/page.md')).mtimeMs, before);
});

test('--check fails for missing or stale copies without rewriting them', (t) => {
  const root = fixture(
    t,
    {
      'docs/ua/page.md': 'новий текст\n',
      'docs/ua/second.md': 'два\n',
      [`${UK}/ua/page.md`]: 'старий текст\n',
    },
    { pages: ['ua/page.md', 'ua/second.md'] },
  );
  const res = run(root, ['--check']);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /out of date: i18n\/uk\/docusaurus-plugin-content-docs\/current\/ua\/page\.md/,
  );
  assert.match(
    res.stderr,
    /out of date: i18n\/uk\/docusaurus-plugin-content-docs\/current\/ua\/second\.md/,
  );
  assert.match(res.stderr, /2 uk page\(s\) need "npm run i18n:sync-uk"/);
  assert.equal(read(root, `${UK}/ua/page.md`), 'старий текст\n');
  assert.equal(fs.existsSync(path.join(root, UK, 'ua/second.md')), false);
});

test('reports a listed page whose source is missing', (t) => {
  const root = fixture(
    t,
    { 'docs/ua/page.md': 'ok\n' },
    {
      pages: ['ua/page.md', 'ua/gone.md'],
    },
  );
  const write = run(root);
  assert.equal(write.status, 1);
  assert.match(write.stderr, /missing source: docs\/ua\/gone\.md/);
  assert.equal(read(root, `${UK}/ua/page.md`), 'ok\n');

  const check = run(root, ['--check']);
  assert.equal(check.status, 1);
  assert.match(check.stderr, /missing source: docs\/ua\/gone\.md/);
});

test('the repository list file is valid JSON with a pages array', () => {
  const list = JSON.parse(
    fs.readFileSync(path.join(scriptsDir, 'i18n-uk-docs.json'), 'utf8'),
  );
  assert.ok(Array.isArray(list.pages));
  assert.ok(Array.isArray(list.translations));
  for (const page of list.pages) assert.equal(typeof page, 'string');
  for (const entry of list.translations)
    assert.equal(typeof entry.page, 'string');
});
