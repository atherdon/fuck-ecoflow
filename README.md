# Моя зброя розум. Мій дух сталевий. Мій код ПЕРЕМОГА.

<!-- fork-status -->

> **Fork note:** This is the [LLazyEmail/fuck-ecoflow](https://github.com/LLazyEmail/fuck-ecoflow) working fork of [atherdon/fuck-ecoflow](https://github.com/atherdon/fuck-ecoflow). Prefer draft PRs against this fork's `main`. Never commit API keys.

# Я Інтелект. Я Система.

# Слава Україні!

# fuck-ecoflow

Published documentation: [https://atherdon.github.io/fuck-ecoflow/](https://atherdon.github.io/fuck-ecoflow/)

## Images from docs/images

Below are the images that live in docs/images so you can view them directly from the repository root README. Each image below is displayed as a smaller thumbnail; click it to open the full-size file.

### AI is stupid

<a href="static/img/ai-is-stupid.png"><img src="static/img/ai-is-stupid.png" width="360" alt="AI is stupid" /></a>

### Concept whiteboard

<a href="static/img/concept-whiteboard.png"><img src="static/img/concept-whiteboard.png" width="360" alt="Concept whiteboard" /></a>

### Jonny Ive be proud

<a href="static/img/jonny-ive-be-proud.png"><img src="static/img/jonny-ive-be-proud.png" width="360" alt="Jonny Ive be proud" /></a>

### Power station with images

<a href="static/img/power-station-with-images.png"><img src="static/img/power-station-with-images.png" width="360" alt="Power station with images" /></a>

### Simple schema whiteboard

<a href="static/img/simple-schema-whiteboard.png"><img src="static/img/simple-schema-whiteboard.png" width="360" alt="Simple schema whiteboard" /></a>

## Setup (docs site)

This repository is a **Docusaurus** documentation site (fork: [LLazyEmail/fuck-ecoflow](https://github.com/LLazyEmail/fuck-ecoflow)).

```bash
# Media uses Git LFS — install git-lfs before clone/pull for full images
git lfs install
npm install
npm start
npm run build
npm run serve
```

Node.js **>= 26.13.1** (`engines` in `package.json`, pinned in `.nvmrc`; CI jobs currently run Node 24). See [AGENTS.md](./AGENTS.md) for the agent/contributor guide.

### Scripts

| Command                                     | Description                                                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm start`                                 | Dev server                                                                                              |
| `npm run build`                             | Production build                                                                                        |
| `npm run check:media`                       | Media guardrails                                                                                        |
| `npm run check:naming`                      | Naming conventions                                                                                      |
| `npm run optimize:media`                    | Optimize doc media (sharp)                                                                              |
| `npm run check:images`                      | Report markdown image refs whose files are missing (report-only; `-- --strict` exits 1, as CI runs it)  |
| `npm run format:check`                      | Prettier check (`npm run format` to fix)                                                                |
| `npm run generate:docs-index`               | Regenerate `docs/pages-index.md` (CI does this on `main`)                                               |
| `npm run changelog`                         | Regenerate `CHANGELOG.md` (CI does this on `main`)                                                      |
| `npm run write-translations -- --locale uk` | Add new UI strings to `i18n/uk/*.json` (use `--locale fr` for `i18n/fr/*.json`)                         |
| `npm run i18n:sync-uk`                      | Copy the Ukrainian pages from `docs/` into the uk locale (`-- --check` reports stale copies)            |
| `npm run check:i18n`                        | uk copies up to date, no orphan uk or fr files, translations list matches the files (CI: i18n workflow) |

## Languages

The site is built in English (default, `/fuck-ecoflow/`), Ukrainian (`/fuck-ecoflow/uk/`) and French (`/fuck-ecoflow/fr/`). `npm start -- --locale uk` or `npm start -- --locale fr` runs the dev server for one translated locale. See [Translations](docs/maintainers/translations.md) for how to add or update a translation.

The **homepage** (`src/pages/index.js` + `src/pages/index.module.css`) follows a full-bleed hero, mission, explore-cards, principles, architecture, and closing layout, with an embedded `HomepageSearch` bar (`src/components/HomepageSearch/`) that queries the built-in local search index at `/search` (and `/uk/search`, `/fr/search`). Its Ukrainian and French strings live in `i18n/uk/code.json` and `i18n/fr/code.json`.

The **Start here** page (`docs/intro.md`, Ukrainian: `i18n/uk/docusaurus-plugin-content-docs/current/intro.md`, French: `i18n/fr/docusaurus-plugin-content-docs/current/intro.md`) is a landing page: a short overview with a photo of a completed case, quick links, a "Start here based on what you need" guide, and cards with a one-line description for every section. Its layout (hero, action buttons, card grids) is styled by the `.intro-*` classes at the end of `src/css/custom.css`, which follow the light and dark theme and stack into one column on phones. All language versions keep the same structure and the same links; when you edit one, update the others.

## Git LFS

Many images and videos are stored with **Git LFS**. Without `git lfs pull`, files may be tiny pointer stubs and the site will show broken media (build may still succeed with warnings).

```bash
git lfs install
git lfs pull
```

If LFS objects 404, ask a maintainer to restore the binaries — do not invent replacements in PRs.

Every binary matching `.gitattributes` (`*.png`, `*.jpg`, `*.jpeg`, `*.gif`, `*.webp`, `*.mp4`, `*.mov`, `*.pdf`) must be committed as an LFS pointer. Files uploaded as plain blobs show up as "should have been pointers, but weren't" and break the CI jobs that commit to `main`. Check with `git lfs fsck --pointers`; fix with `git add --renormalize .`.

## CI

Workflows in `.github/workflows/` call reusable workflows from [`LLazyEmail/documentation-actions`](https://github.com/LLazyEmail/documentation-actions). Where a short-name alias exists, the caller uses it and stays pinned at `@v2`: `reusable-test-deploy`, `reusable-pages-deploy`, `reusable-image-check`, `reusable-auto-rebase`, and `reusable-npm-check`. Each alias accepts the same inputs as the long name.

| Workflow                | When                | What it does                                                                                                                                                      |
| ----------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build docs              | PRs, `main`         | Docusaurus build with LFS objects (`lfs: true`)                                                                                                                   |
| Test deployment         | PRs to `main`       | Docusaurus build                                                                                                                                                  |
| Build images            | PRs                 | build with LFS objects and verify every image in the output                                                                                                       |
| Media guardrails        | PRs touching media  | `npm run check:media` on added/renamed media                                                                                                                      |
| Naming conventions      | PRs touching docs   | `npm run check:naming` on added/renamed paths                                                                                                                     |
| Check images            | PRs touching docs   | `npm run check:images -- --strict`; fails when a doc references a missing image                                                                                   |
| Markdown lint           | PRs, `main`         | markdownlint                                                                                                                                                      |
| Link check              | PRs, weekly         | lychee                                                                                                                                                            |
| Star request comment    | PR opened           | one comment (`pull_request_target`)                                                                                                                               |
| Update changelog        | push to `main`      | regenerates and commits `CHANGELOG.md`                                                                                                                            |
| Update docs pages index | docs push to `main` | regenerates and commits `docs/pages-index.md`                                                                                                                     |
| Deploy                  | push to `main`      | builds with LFS objects and publishes the site                                                                                                                    |
| Auto-rebase open PRs    | every 6 hours       | updates open PR branches that are behind `main`; conflicting PRs get the `has-conflicts` label and turn the run red, PRs with failing checks get `checks-failing` |

Auto-rebase ends with an overview table in the run summary (one row per PR, with a _Checks not green_ column). Failing check names need the `AUTO_REBASE_TOKEN` secret (a personal access token that can read checks); without it the workflow uses GitHub's "unstable" merge state.

`CHANGELOG.md` and `docs/pages-index.md` are generated; don't edit them by hand.

## Site structure

The sidebar is defined explicitly in [`sidebars.js`](./sidebars.js) (it is no longer generated from the folder tree), so readers get one clear order. Files and URLs are unchanged; only the order, grouping, and labels in the sidebar differ.

| Sidebar group                     | What is inside                                                                                                                                                                                                                                                                           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start here, How to read this site | Entry pages                                                                                                                                                                                                                                                                              |
| Problem                           | Problem overview, Problem statement, Situation                                                                                                                                                                                                                                           |
| Charging station                  | Overview, Specification only, Versions, Completed cases, White box vs EcoFlow, Tasks, Inspiration & side projects, **Notes & brainstorming** (Information & notes, grouped into Concept and design / Power and charging / People and conversations / Other notes, plus Unfinished notes) |
| Other projects                    | Outsourcing engineering, 3D to print                                                                                                                                                                                                                                                     |
| Team & lab                        | Team overview, Partners and members, Our lab, Veteran business concept                                                                                                                                                                                                                   |
| Project records                   | Communication (People and groups / Other notes), Reports, Orders                                                                                                                                                                                                                         |
| Reference                         | Glossary, Feedback, All pages, Maintainers                                                                                                                                                                                                                                               |

The top menu follows the same order (Start here, Problem, Charging station, Team & lab, All pages), and the footer adds a **Project records** column. Ukrainian and French labels for the new groups and renamed entries are in `i18n/uk/` and `i18n/fr/` (`docusaurus-plugin-content-docs/current.json`, `navbar.json`, and `footer.json`).

When you add a page, add it to `sidebars.js` as well: a doc that is not listed there still builds, but it does not appear in the sidebar. A doc's own `sidebar_label` in front matter wins over a label set in `sidebars.js`. A category that links to its folder's landing page lists its children explicitly, so the landing page is not repeated as a child entry.
