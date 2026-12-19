import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { makeTempDir, writeFiles, copyScripts, runScript } from './helpers.mjs';

const UK = 'i18n/uk/docusaurus-plugin-content-docs/current';
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// The script resolves the repo root from its own location, so run a copy.
function fixture(t, files) {
  const root = makeTempDir(t);
  copyScripts(root, ['check-missing-images.mjs']);
  writeFiles(root, files);
  return root;
}

function run(root, args = []) {
  return runScript(
    path.join(root, 'scripts', 'check-missing-images.mjs'),
    args,
    {
      cwd: root,
    },
  );
}

test('reports nothing when every referenced image exists', (t) => {
  const root = fixture(t, {
    'static/img/ok.png': PNG,
    'docs/guide/pic.png': PNG,
    'docs/guide/page.md': '![ok](/img/ok.png)\n![rel](./pic.png)\n',
  });
  const res = run(root, ['--strict']);
  assert.equal(res.status, 0, res.stdout);
  assert.match(res.stdout, /Missing image refs: 0/);
});

test('resolves root-absolute refs against static/ and reports missing ones', (t) => {
  const root = fixture(t, {
    'docs/a.md': '![x](/img/missing.png)\n',
    [`${UK}/a.md`]: '![y](/img/also-missing.png "title")\n',
  });
  const res = run(root);
  assert.equal(res.status, 0, 'report-only unless --strict');
  assert.match(res.stdout, /docs\/a\.md -> \/img\/missing\.png/);
  assert.match(
    res.stdout,
    /i18n\/uk\/docusaurus-plugin-content-docs\/current\/a\.md -> \/img\/also-missing\.png/,
  );
  assert.match(res.stdout, /Missing image refs: 2/);
  assert.equal(run(root, ['--strict']).status, 1);
});

test('resolves relative refs against the markdown file folder', (t) => {
  const root = fixture(t, {
    'docs/guide/images/here.png': PNG,
    'docs/shared.png': PNG,
    'docs/guide/page.md':
      '![here](./images/here.png)\n![gone](./images/gone.png)\n![up](../shared.png)\n',
  });
  const res = run(root);
  assert.match(res.stdout, /docs\/guide\/page\.md -> \.\/images\/gone\.png/);
  assert.doesNotMatch(res.stdout, /here\.png|shared\.png/);
  assert.match(res.stdout, /Missing image refs: 1/);
});

test('decodes URL-encoded refs and keeps balanced parentheses', (t) => {
  const root = fixture(t, {
    'docs/img/image 1.png': PNG,
    'docs/img/photo_(1).jpg': PNG,
    'docs/a.md':
      '![a](./img/image%201.png)\n![b](./img/photo_(1).jpg)\n![c](./img/image%201.png?raw=1#x)\n',
  });
  const res = run(root, ['--strict']);
  assert.equal(res.status, 0, res.stdout);
  assert.match(res.stdout, /Missing image refs: 0/);
});

test('keeps invalid percent-encoding as-is instead of crashing', (t) => {
  const root = fixture(t, { 'docs/a.md': '![a](./img/bad%zz.png)\n' });
  const res = run(root);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /docs\/a\.md -> \.\/img\/bad%zz\.png/);
  assert.match(res.stdout, /Missing image refs: 1/);
});

test('strips angle brackets around link targets', (t) => {
  const root = fixture(t, {
    'docs/img/here.png': PNG,
    'docs/a.md': '![a](<./img/here.png>)\n![b](<./img/gone.png>)\n',
  });
  const res = run(root);
  assert.doesNotMatch(res.stdout, /here\.png/);
  assert.match(res.stdout, /docs\/a\.md -> <\.\/img\/gone\.png>/);
  assert.match(res.stdout, /Missing image refs: 1/);
});

test('skips external http(s), data: and mailto: refs', (t) => {
  const root = fixture(t, {
    'docs/a.md':
      '![a](https://example.com/a.png)\n![b](http://example.com/b.png)\n![c](data:image/png;base64,AAAA)\n',
  });
  const res = run(root, ['--strict']);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /Missing image refs: 0/);
});

test('ignores refs inside fenced and inline code', (t) => {
  const root = fixture(t, {
    'docs/a.md':
      '```md\n![f](/img/fenced.png)\n```\n\n~~~\n![t](/img/tilde.png)\n~~~\n\nUse `![i](/img/inline.png)` here.\n',
  });
  const res = run(root, ['--strict']);
  assert.equal(res.status, 0, res.stdout);
  assert.match(res.stdout, /Missing image refs: 0/);
});

test('refs inside HTML comments are listed as hidden and not counted', (t) => {
  const root = fixture(t, {
    'docs/a.md':
      '<!-- hidden gallery\n![h](/img/hidden.png)\n-->\n\n![v](/img/visible.png)\n',
  });
  const res = run(root, ['--strict']);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /Hidden \(inside HTML comments, not counted\): 1/);
  assert.match(res.stdout, /  docs\/a\.md -> \/img\/hidden\.png/);
  assert.match(res.stdout, /Missing image refs: 1/);

  const onlyHidden = fixture(t, {
    'docs/a.md': '<!-- ![h](/img/hidden.png) -->\n',
  });
  assert.equal(run(onlyHidden, ['--strict']).status, 0);
});

test('skips dot folders and folders that are not part of the site', (t) => {
  const root = fixture(t, {
    'docs/a.mdx': '![x](/img/nope.png)\n',
    '.hidden/h.md': '![x](/img/dot.png)\n',
    'build/b.md': '![x](/img/build.png)\n',
    'node_modules/pkg/n.md': '![x](/img/nm.png)\n',
    'abs-dont-look-here/z.md': '![x](/img/abs.png)\n',
  });
  const res = run(root);
  assert.match(res.stdout, /docs\/a\.mdx -> \/img\/nope\.png/);
  assert.doesNotMatch(res.stdout, /dot\.png|build\.png|nm\.png|abs\.png/);
  assert.match(res.stdout, /Missing image refs: 1/);
});
