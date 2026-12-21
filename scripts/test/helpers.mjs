/**
 * Shared helpers for the zero-dependency script tests (`node --test`).
 *
 * Each test runs a repo script as a child process inside a throw-away fixture
 * directory, so the real docs/, i18n/, static/ and build/ trees are never
 * touched.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const scriptsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

/** Create an empty temp dir that is removed after the test. */
export function makeTempDir(t, prefix = 'fuck-ecoflow-scripts-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return fs.realpathSync(dir);
}

/** Write `files` ({ relativePath: contents }) under `root`, creating dirs. */
export function writeFiles(root, files) {
  for (const [rel, contents] of Object.entries(files)) {
    const full = path.join(root, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, contents);
  }
}

/**
 * Copy the given scripts into `<root>/scripts/` so scripts that resolve the
 * repo root from their own location (generate-docs-index,
 * check-missing-images) operate on the fixture instead of the real repository.
 */
export function copyScripts(root, names) {
  fs.mkdirSync(path.join(root, 'scripts'), { recursive: true });
  for (const name of names) {
    fs.copyFileSync(
      path.join(scriptsDir, name),
      path.join(root, 'scripts', name),
    );
  }
}

/**
 * Environment for child processes. Git quoting is reset to Git's default
 * (`core.quotePath=true`, as on GitHub Actions runners) so tests catch
 * problems with non-ASCII paths even when the local shell disables quoting.
 */
export function childEnv(extra = {}) {
  const env = { ...process.env };
  delete env.GIT_CONFIG_COUNT;
  delete env.GITHUB_BASE_REF;
  for (let i = 0; i < 64; i += 1) {
    delete env[`GIT_CONFIG_KEY_${i}`];
    delete env[`GIT_CONFIG_VALUE_${i}`];
  }
  return {
    ...env,
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_CONFIG_NOSYSTEM: '1',
    ...extra,
  };
}

/** Run `git ...args` in `cwd`; throws on failure. Returns trimmed stdout. */
export function git(cwd, args) {
  const res = spawnSync(
    'git',
    [
      '-c',
      'user.name=test',
      '-c',
      'user.email=test@example.com',
      '-c',
      'commit.gpgsign=false',
      ...args,
    ],
    { cwd, encoding: 'utf8', env: childEnv() },
  );
  if (res.status !== 0) {
    throw new Error(`git ${args.join(' ')} failed: ${res.stderr}`);
  }
  return res.stdout.trim();
}

/** Initialise a git repo in `root` with an initial commit of `files`. */
export function initRepo(root, files = {}) {
  git(root, ['init', '-q', '-b', 'main']);
  writeFiles(root, { 'README.md': 'fixture\n', ...files });
  git(root, ['add', '-A']);
  git(root, ['commit', '-q', '-m', 'base']);
  return git(root, ['rev-parse', 'HEAD']);
}

/** Apply `changes` (write files / run git commands) and commit them. */
export function commitChanges(root, files = {}, gitCommands = []) {
  writeFiles(root, files);
  for (const args of gitCommands) git(root, args);
  git(root, ['add', '-A']);
  git(root, ['commit', '-q', '-m', 'change']);
  return git(root, ['rev-parse', 'HEAD']);
}

/** Run `node <script> ...args` with cwd `cwd`; returns { status, stdout, stderr }. */
export function runScript(script, args = [], { cwd, env = {} } = {}) {
  const res = spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: 'utf8',
    env: childEnv(env),
  });
  return { status: res.status, stdout: res.stdout, stderr: res.stderr };
}
