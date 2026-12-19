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
  copyScripts(root, ['check-media-guardrails.mjs']);
  const base = initRepo(root, baseFiles);
  return { root, base };
}

function run(root, base, args = [], env = {}) {
  return runScript(
    path.join(root, 'scripts', 'check-media-guardrails.mjs'),
    args.length ? args : ['--base', base, '--head', 'HEAD'],
    { cwd: root, env },
  );
}

const bytes = (n) => Buffer.alloc(n, 1);

test('passes when nothing was added', (t) => {
  const { root, base } = fixture(t);
  const res = run(root, base);
  assert.equal(res.status, 0);
  assert.match(
    res.stdout,
    /No added, copied, or renamed media paths to check\./,
  );
});

test('passes for small new images and non-media files', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/a/photo.png': bytes(1000),
    'docs/a/photo.JPG': bytes(1000),
    'docs/a/anim.webp': bytes(1000),
    'docs/a/page.md': '# page\n',
  });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
  assert.match(
    res.stdout,
    /Media guardrail check passed for 4 added\/copied\/renamed path\(s\)\./,
  );
});

test('rejects new local video files (.mp4, .mov, any case)', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, {
    'docs/clip.mp4': bytes(10),
    'static/movie.MOV': bytes(10),
  });
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /Media guardrail check failed\./);
  assert.match(res.stderr, /- docs\/clip\.mp4: new local video files/);
  assert.match(res.stderr, /- static\/movie\.MOV: new local video files/);
});

test('rejects new local video files with non-ASCII names (git path quoting)', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, { 'docs/відео тест.mp4': bytes(10) });
  const res = run(root, base);
  assert.equal(
    res.status,
    1,
    `expected failure, got:\n${res.stdout}${res.stderr}`,
  );
  assert.match(res.stderr, /- docs\/відео тест\.mp4: new local video files/);
});

test('rejects new images above the size limit and honours MAX_NEW_IMAGE_BYTES', (t) => {
  const { root, base } = fixture(t);
  commitChanges(root, { 'docs/big.png': bytes(3 * 1024 * 1024) });
  const res = run(root, base, [], { MAX_NEW_IMAGE_BYTES: String(1024 * 1024) });
  assert.equal(res.status, 1);
  assert.match(
    res.stderr,
    /- docs\/big\.png: new image is 3\.0 MiB; optimize it below 1\.0 MiB/,
  );

  // Default limit is 200 MiB, so the same image passes without the override.
  const relaxed = run(root, base);
  assert.equal(relaxed.status, 0, relaxed.stderr);
});

test('checks images renamed or copied into a new path', (t) => {
  const { root, base } = fixture(t, { 'docs/old-clip.mp4': bytes(10) });
  commitChanges(root, {}, [['mv', 'docs/old-clip.mp4', 'docs/new-clip.mp4']]);
  const res = run(root, base);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /- docs\/new-clip\.mp4: new local video files/);
});

test('ignores modified existing media (only added/copied/renamed paths)', (t) => {
  const { root, base } = fixture(t, { 'docs/existing.mp4': bytes(10) });
  commitChanges(root, { 'docs/existing.mp4': bytes(20) });
  const res = run(root, base);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /No added, copied, or renamed media paths/);
});

test('rejects unknown arguments and missing option values', (t) => {
  const { root, base } = fixture(t);
  const unknown = run(root, base, ['--bogus']);
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /Unknown argument: --bogus/);
  const missing = run(root, base, ['--base']);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /Missing value for --base/);
});
