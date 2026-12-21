import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {
  makeTempDir,
  copyScripts,
  initRepo,
  commitChanges,
  runScript,
} from './helpers.mjs';

function fixture(t, baseFiles = {}) {
  const root = makeTempDir(t);
  copyScripts(root, ['check-naming-conventions.mjs']);
  const base = initRepo(root, { 'docs/intro.md': '# intro\n', ...baseFiles });
  return { root, base };
}

function run(root, base, args) {
  return runScript(
    path.join(root, 'scripts', 'check-naming-conventions.mjs'),
    args ?? ['--base', base, '--head', 'HEAD'],
    { cwd: root },
  );
}

test('passes when no docs paths were added', (t) => {
  const { root, base } = fixture(t);
  const res = run(root, base);
  assert.equal(res.status, 0);
  assert.match(
    res.stdout,
    /No added, copied, or renamed docs paths to check\./,
  );
});

test('passes for lowercase kebab-case files in new kebab-case folders', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/new-section/page-2.md': 'a',
    'docs/new-section/sub/readme.mdx': 'b',
    'docs/top-level.md': 'c',
  });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
  assert.match(
    res.stdout,
    /Naming convention check passed for 3 docs path\(s\)\./,
  );
});

test('allows the reserved _category_.json file name', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, { 'docs/new-section/_category_.json': '{}' });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
});

test('rejects spaces and uppercase letters in file names', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/Bad Name.md': 'a',
    'docs/CamelCase.md': 'b',
  });
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /Naming convention check failed\./);
  assert.match(
    res.stderr,
    /- docs\/Bad Name\.md: file name must not contain spaces/,
  );
  assert.match(
    res.stderr,
    /- docs\/CamelCase\.md: file name must be lowercase kebab-case/,
  );
  assert.match(res.stderr, /docs\/maintainers\/repository-organization\.md/);
});

test('rejects parentheses, uppercase extensions and missing extensions', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/photo-(1).png': 'a',
    'docs/upper.MD': 'b',
    'docs/no-extension': 'c',
  });
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /photo-\(1\)\.png: file name must not contain parentheses/,
  );
  assert.match(res.stderr, /upper\.MD: extension "\.MD" must be lowercase/);
  assert.match(
    res.stderr,
    /no-extension: file names in docs must include a lowercase extension/,
  );
});

test('rejects new folders with bad names, including UUID-only folders', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/Bad Folder/ok.md': 'a',
    'docs/123e4567-e89b-12d3-a456-426614174000/ok.md': 'b',
  });
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /- docs\/Bad Folder: folder name must not contain spaces/,
  );
  assert.match(
    res.stderr,
    /- docs\/123e4567-e89b-12d3-a456-426614174000: folder name must not be a UUID-only value/,
  );
});

test('does not re-check folders that already existed on the base ref', (t) => {
  const { root, base } = fixture(t, { 'docs/Legacy Folder/old.md': 'a' });
  commitChanges(root, { 'docs/Legacy Folder/new-page.md': 'b' });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
});

test('reports non-ASCII paths readably instead of git octal escapes', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, { 'docs/Тека/сторінка.md': 'a' });
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /- docs\/Тека\/сторінка\.md: file name must be lowercase kebab-case/,
  );
  assert.match(
    res.stderr,
    /- docs\/Тека: folder name must be lowercase kebab-case/,
  );
  assert.doesNotMatch(res.stderr, /\\3\d\d/);
  assert.doesNotMatch(res.stderr, /- "docs: folder name/);
});

test('checks the new path of renamed docs files', (t) => {
  const { root, base } = fixture(t, { 'docs/good-name.md': 'same content\n' });
  commitChanges(root, {}, [['mv', 'docs/good-name.md', 'docs/Bad Name.md']]);
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /- docs\/Bad Name\.md/);
});

test('ignores files outside docs/ and modified docs files', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'static/Bad Name.png': 'a',
    'docs/intro.md': 'changed\n',
  });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /No added, copied, or renamed docs paths/);
});

test('rejects unknown arguments and missing option values', (t) => {
  const { root, base } = fixture(t);
  const unknown = run(root, base, ['--bogus']);
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /Unknown argument: --bogus/);
  const missing = run(root, base, ['--head', '--base', base]);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /Missing value for --head/);
});
