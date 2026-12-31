# Script tests

Zero-dependency unit tests for the helper scripts in `scripts/`, written with
the built-in [`node:test`](https://nodejs.org/api/test.html) runner.

```bash
node --test 'scripts/test/*.test.mjs'
```

Use the quoted glob: on Node 24 a bare directory argument such as
`node --test scripts/test` is treated as a module path and fails with
`MODULE_NOT_FOUND`.

CI runs the same command in `.github/workflows/script-tests.yml` on Node 24
whenever `scripts/**` changes.

## What is covered

| Test file                           | Script under test                      | Focus                                                                                                                              |
| ----------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `check-media-guardrails.test.mjs`   | `scripts/check-media-guardrails.mjs`   | new videos, image size limit and `MAX_NEW_IMAGE_BYTES`, renames, modified files, non-ASCII names, bad arguments                    |
| `check-naming-conventions.test.mjs` | `scripts/check-naming-conventions.mjs` | kebab-case files and folders, spaces, parentheses, extensions, UUID folders, legacy folders, renames, non-ASCII names              |
| `check-missing-images.test.mjs`     | `scripts/check-missing-images.mjs`     | `/img/` vs relative refs, URL-encoding, parentheses, angle brackets, code and HTML comments, skipped folders, `--strict`           |
| `generate-docs-index.test.mjs`      | `scripts/generate-docs-index.mjs`      | table rows, title fallbacks, pipe escaping, skipped entries, idempotence                                                           |
| `sync-uk-docs.test.mjs`             | `scripts/sync-uk-docs.mjs`             | copying uk pages, image and link rewriting, `--check`, missing sources, list file shape                                            |
| `check-i18n.test.mjs`               | `scripts/check-i18n.mjs`               | orphan uk files, missing translations, pages listed twice                                                                          |
| `optimize-doc-media.test.mjs`       | `scripts/optimize-doc-media.mjs`       | size threshold, resizing, `--dry-run`, minimum savings, unreadable files (uses the repo's `sharp`; skipped if it is not installed) |

`helpers.mjs` creates a temporary fixture directory per test and runs the script
as a child process there, so the real `docs/`, `i18n/`, `static/` and `build/`
trees are never modified. Scripts that locate the repository root from their own
file path (`generate-docs-index.mjs`, `check-missing-images.mjs`) are copied into
`<fixture>/scripts/` first. The git-based checks run inside a temporary git
repository; the helpers force Git's default `core.quotePath=true` (as on GitHub
Actions) so quoting problems with non-ASCII paths are caught.

## Bug fixed alongside these tests

`check-media-guardrails.mjs` and `check-naming-conventions.mjs` read
`git diff --name-status` output without `-z`. With Git's default
`core.quotePath=true`, paths containing non-ASCII characters (for example
Ukrainian file names) are printed C-quoted, like `"docs/\320\262...mp4"`.

- The media check then saw an extension of `.mp4"`, so a newly added local video
  with a non-ASCII name passed the guardrail.
- The naming check printed the escaped path and split the leading quote as part
  of the folder name, producing confusing messages such as `- "docs: folder name
must be lowercase kebab-case`.

Both scripts now use `git diff --name-status -z`, which never quotes paths. The
tests `rejects new local video files with non-ASCII names (git path quoting)`
and `reports non-ASCII paths readably instead of git octal escapes` fail on the
old scripts and pass on the fixed ones.

## Bilingual documentation integrity

`bilingual-docs-integrity.test.mjs` is discovered automatically by the same test command. It reads the current `docs/`, `i18n/`, `sidebars.js` and `docusaurus.config.js` without changing them. It checks English and Ukrainian page correspondence, front matter, unique document ids and URLs, sidebar and category references, navigation links, and Ukrainian sidebar translations. Unlike the helper-script tests, it uses the Docusaurus packages installed by `npm ci`.

```bash
node --test scripts/test/bilingual-docs-integrity.test.mjs
```
