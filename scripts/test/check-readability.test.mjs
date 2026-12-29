import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { makeTempDir, writeFiles, copyScripts, runScript } from './helpers.mjs';

const UK = 'i18n/uk/docusaurus-plugin-content-docs/current';

function fixture(t, files) {
  const root = makeTempDir(t);
  copyScripts(root, ['check-readability.mjs']);
  writeFiles(root, files);
  return root;
}

function run(root, args = []) {
  return runScript(path.join(root, 'scripts', 'check-readability.mjs'), args, {
    cwd: root,
  });
}

function details(root, file) {
  const res = run(root, ['--details', file]);
  assert.equal(res.status, 0, res.stderr);
  return JSON.parse(res.stdout);
}

const words = (n) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');

test('counts bare URLs but not labelled links or autolinks', (t) => {
  const root = fixture(t, {
    'docs/links.md': [
      '# Links',
      '',
      'https://example.com/a',
      '',
      '[Example](https://example.com/b)',
      '',
      '<https://example.com/c>',
      '',
      '`https://example.com/d`',
      '',
    ].join('\n'),
  });
  assert.equal(details(root, 'docs/links.md').bareUrls, 1);
});

test('flags long paragraphs as walls of text', (t) => {
  const root = fixture(t, {
    'docs/wall.md': `# Wall\n\n${words(120)}\n\nShort paragraph.\n`,
  });
  const d = details(root, 'docs/wall.md');
  assert.equal(d.longParas.length, 1);
  assert.equal(d.longestPara, 120);
});

test('measures runs of stacked images and ignores gallery grids', (t) => {
  const stacked = Array.from(
    { length: 6 },
    (_, i) => `![p${i}](./p${i}.jpg)\n`,
  ).join('\n');
  const grid = Array.from(
    { length: 6 },
    (_, i) =>
      `<figure className={styles.photo}>\n\n![p${i}](./p${i}.jpg)\n\n</figure>\n`,
  ).join('');
  const root = fixture(t, {
    'docs/stacked.md': `# Stacked\n\n${stacked}`,
    'docs/grid.md': `# Grid\n\n<div className={styles.gallery}>\n${grid}</div>\n`,
  });
  const a = details(root, 'docs/stacked.md');
  const b = details(root, 'docs/grid.md');
  assert.equal(a.images, 6);
  assert.equal(a.longestImageRun, 6);
  assert.equal(b.images, 6);
  assert.equal(b.longestImageRun, 0);
  assert.ok(a.score > b.score);
});

test('does not score archived text in <details>, code blocks or HTML comments', (t) => {
  const root = fixture(t, {
    'docs/archive.md': [
      '# Page',
      '',
      'Visible text.',
      '',
      '<details>',
      '<summary>Original</summary>',
      '',
      words(150),
      '',
      'https://example.com/archived',
      '',
      '</details>',
      '',
      '```',
      'https://example.com/code',
      '```',
      '',
      '<!--',
      'https://example.com/hidden',
      '-->',
      '',
    ].join('\n'),
  });
  const d = details(root, 'docs/archive.md');
  assert.equal(d.longParas.length, 0);
  assert.equal(d.bareUrls, 0);
});

test('ranks the hardest page first and scans the uk locale too', (t) => {
  const root = fixture(t, {
    'docs/pages-index.md': '# Index\n',
    'docs/easy.md': '# Easy\n\n## One\n\n- a\n- b\n',
    'docs/hard.md': `${words(200)}\n\n${words(200)}\n`,
    [`${UK}/uk-page.md`]:
      'https://example.com/one\n\nhttps://example.com/two\n',
  });
  const res = run(root, ['--json']);
  assert.equal(res.status, 0, res.stderr);
  const rows = JSON.parse(res.stdout);
  assert.equal(rows[0].file, 'docs/hard.md');
  assert.ok(rows.some((r) => r.locale === 'uk'));
  assert.ok(!rows.some((r) => r.file === 'docs/pages-index.md'));

  const top = run(root, ['--top', '1']);
  assert.equal(top.status, 0, top.stderr);
  assert.match(top.stdout, /docs\/hard\.md/);
  assert.doesNotMatch(top.stdout, /docs\/easy\.md/);
});
