# AGENTS.md — guide for AI coding agents

This repository is the **LLazyEmail** fork of `fuck-ecoflow` — a Docusaurus documentation site about EcoFlow-related engineering, charging-station work, and outsourcing notes.

## Goals

1. Keep `npm run build` green.
2. Never delete existing docs content; annotate or extend.
3. Prefer small single-purpose draft PRs on this fork's `main` (not upstream).
4. Media is Git LFS — do not invent binaries. As of 2026-11-16 all 520 LFS objects on `main` download; keep new binaries as LFS pointers (`git lfs fsck --pointers` must report nothing).

## Setup

```bash
git lfs install
npm install
npm start
npm run build
npm run check:media
npm run check:naming
```

Node.js **>= 26.13.1** (`package.json` `engines`, `.nvmrc`); CI jobs currently run Node 24.

## Layout

| Path | Purpose |
| --- | --- |
| `docs/` | Documentation (Ukrainian/English mixed content) |
| `scripts/` | Media, naming and missing-image checks; docs index generator; media optimizer |
| `static/` | Static assets |
| `.github/workflows/` | CI — prefer `LLazyEmail/documentation-actions` `@v2` |

## Languages

The site has three active languages, configured in `docusaurus.config.js`: English (`en`, default), Ukrainian (`uk`) and French (`fr`). When adding or changing reader-facing documentation or UI text, apply the change to all three languages in the same PR, not only to English and Ukrainian.

| Language | Path |
| --- | --- |
| English (`en`, default) | `docs/<path>` |
| Ukrainian (`uk`) | `i18n/uk/docusaurus-plugin-content-docs/current/<path>` |
| French (`fr`) | `i18n/fr/docusaurus-plugin-content-docs/current/<path>` |

For example, `docs/intro.md` corresponds to `i18n/uk/docusaurus-plugin-content-docs/current/intro.md` and `i18n/fr/docusaurus-plugin-content-docs/current/intro.md`.

- Provide each new page in English, Ukrainian and French. When updating an existing page, update its Ukrainian and French versions too. If a translation is missing, that locale currently falls back to `docs/`; add the missing translation so the updated page is available in all three languages.
- Keep the front matter `slug` and `id` the same across translations. Translate `title`, `sidebar_label` and `description` as needed. Point relative image paths at the original images in `docs/` rather than copying images, and follow [Translations](docs/maintainers/translations.md) for links.
- Keep original wording and language, including archived original text, and use only verified facts in every language.
- For pages listed under `pages` in `scripts/i18n-uk-docs.json` (pages already written in Ukrainian), edit the original in `docs/` and run `npm run i18n:sync-uk`; do not edit those Ukrainian copies by hand. Write their French versions in `i18n/fr/docusaurus-plugin-content-docs/current/`. For English pages listed under `translations`, edit the Ukrainian translation directly in `i18n/uk/docusaurus-plugin-content-docs/current/`, and add new Ukrainian translations of English pages to that list.
- When moving or renaming a page, move its corresponding Ukrainian and French files too, update links and `scripts/i18n-uk-docs.json`, and keep old URLs working through client redirects.
- Apply UI text changes (navbar, footer, sidebar categories, homepage and `<Translate>` strings in `src/`) to all three languages. Run both commands below and translate the new or changed `message` values in `i18n/uk/` and `i18n/fr/`; change only `message` in the JSON files:

```bash
npm run write-translations -- --locale uk
npm run write-translations -- --locale fr
```

- Before opening a PR, run `npm run check:i18n` and `npm run build` (or CI) to check all three locales. List the languages covered in the PR description. Have a person who knows the subject review every translated page before it is merged.

## Related ecosystem (research starting points)

When porting ideas, attribute upstream projects in PR bodies:

- [tolwi/hassio-ecoflow-cloud](https://github.com/tolwi/hassio-ecoflow-cloud) — HA cloud integration
- [rabits/ha-ef-ble](https://github.com/rabits/ha-ef-ble) — BLE HA integration
- [berezhinskiy/ecoflow_exporter](https://github.com/berezhinskiy/ecoflow_exporter) — Prometheus exporter
- [foxthefox/ioBroker.ecoflow-mqtt](https://github.com/foxthefox/ioBroker.ecoflow-mqtt) — MQTT / ioBroker
- [Mark-Hicks/ecoflow-api-examples](https://github.com/Mark-Hicks/ecoflow-api-examples) — public API examples
- [tess1o/go-ecoflow](https://github.com/tess1o/go-ecoflow) — Go client

## Secrets

No EcoFlow cloud credentials are required for the **docs site** build. If demo scripts are added later that call EcoFlow APIs, use mocks in tests and list required env vars for humans (`ECOFLOW_ACCESS_KEY`, `ECOFLOW_SECRET_KEY`, etc.) — never commit secrets.

## CI

Adopt reusable workflows from `LLazyEmail/documentation-actions` pinned `@v2`. Prefer short-name aliases from [DA naming](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/naming.md) when they exist (`reusable-test-deploy`, `reusable-pages-deploy`, `reusable-image-check`, `reusable-auto-rebase`, `reusable-npm-check`). Pages deploy callers may need `permissions.contents: write` until documentation-actions#33.

## Commits

```
Co-authored-by: petroved <arthur.tkachenko.netweight@gmail.com>
```
