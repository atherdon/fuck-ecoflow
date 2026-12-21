import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { scriptsDir, makeTempDir, runScript } from './helpers.mjs';

// sharp is already a devDependency of this repo; skip if it is not installed.
const repoRoot = path.resolve(scriptsDir, '..');
let sharp = null;
try {
  sharp = createRequire(path.join(repoRoot, 'package.json'))('sharp');
} catch {
  sharp = null;
}
const script = path.join(scriptsDir, 'optimize-doc-media.mjs');
const opts = { skip: sharp ? false : 'sharp is not installed' };

// Noisy image so the source is large and re-encoding actually saves bytes.
async function noisyImage(width, height, format) {
  const raw = Buffer.alloc(width * height * 3);
  let seed = 12345;
  for (let i = 0; i < raw.length; i += 1) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    raw[i] = seed % 256;
  }
  const img = sharp(raw, { raw: { width, height, channels: 3 } });
  return format === 'png'
    ? img.png({ compressionLevel: 0 }).toBuffer()
    : img.jpeg({ quality: 100 }).toBuffer();
}

function write(root, rel, data) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, data);
}

function run(root, args = [], env = {}) {
  return runScript(script, args, { cwd: root, env });
}

test('skips images smaller than the minimum size', opts, async (t) => {
  const root = makeTempDir(t);
  const small = await noisyImage(50, 50, 'jpeg');
  write(root, 'docs/small.jpg', small);
  const res = run(root);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Scanned 1 images\. Optimized 0\. Skipped 1\./);
  assert.deepEqual(fs.readFileSync(path.join(root, 'docs/small.jpg')), small);
});

test(
  'optimizes and resizes large images in nested docs folders',
  opts,
  async (t) => {
    const root = makeTempDir(t);
    const big = await noisyImage(2400, 1200, 'jpeg');
    write(root, 'docs/a/b/big.jpg', big);
    write(root, 'docs/a/notes.md', '# not an image');
    write(root, 'docs/a/anim.gif', 'GIF89a');
    const res = run(root, [], { MEDIA_MIN_BYTES: '1024' });
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /optimized docs\/a\/b\/big\.jpg/);
    assert.match(res.stdout, /Scanned 1 images\. Optimized 1\. Skipped 0\./);
    const after = fs.readFileSync(path.join(root, 'docs/a/b/big.jpg'));
    assert.ok(after.length < big.length);
    const meta = await sharp(after).metadata();
    assert.equal(meta.width, 1600);
    assert.equal(meta.height, 800);
    assert.equal(
      fs.existsSync(path.join(root, 'docs/a/b/big.jpg.optimized')),
      false,
    );
  },
);

test(
  '--dry-run reports savings but leaves files unchanged',
  opts,
  async (t) => {
    const root = makeTempDir(t);
    const big = await noisyImage(800, 800, 'png');
    write(root, 'docs/big.png', big);
    const res = run(root, ['--dry-run'], { MEDIA_MIN_BYTES: '1024' });
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /would optimize docs\/big\.png/);
    assert.match(res.stdout, /\(dry run\)\./);
    assert.deepEqual(fs.readFileSync(path.join(root, 'docs/big.png')), big);
    assert.equal(
      fs.existsSync(path.join(root, 'docs/big.png.optimized')),
      false,
    );
  },
);

test(
  'keeps the original when optimization saves less than the minimum ratio',
  opts,
  async (t) => {
    const root = makeTempDir(t);
    const big = await noisyImage(800, 800, 'jpeg');
    write(root, 'docs/big.jpeg', big);
    // Require an impossible 100% saving, so nothing is replaced.
    const res = run(root, [], {
      MEDIA_MIN_BYTES: '1024',
      MEDIA_MIN_SAVINGS_RATIO: '1',
    });
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /Optimized 0\. Skipped 1\./);
    assert.deepEqual(fs.readFileSync(path.join(root, 'docs/big.jpeg')), big);
  },
);

test('skips unreadable image files with a warning', opts, async (t) => {
  const root = makeTempDir(t);
  const junk = Buffer.alloc(4096, 7);
  write(root, 'docs/broken.webp', junk);
  const res = run(root, [], { MEDIA_MIN_BYTES: '1024' });
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stderr, /skipped docs\/broken\.webp/);
  assert.match(res.stdout, /Optimized 0\. Skipped 1\./);
  assert.deepEqual(fs.readFileSync(path.join(root, 'docs/broken.webp')), junk);
  assert.equal(
    fs.existsSync(path.join(root, 'docs/broken.webp.optimized')),
    false,
  );
});
