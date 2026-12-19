---
sidebar_position: 3
slug: /maintainers/unreferenced-media-audit
---

# Unreferenced media audit

This page lists media files that are stored in the repository but are not shown on any page of the site. It is an **audit only**: no media file is deleted, moved or renamed because of this page, and nothing will be removed without an explicit decision from the repository owner (see [#166](https://github.com/atherdon/fuck-ecoflow/issues/166)).

:::note Refreshed 2026-12-19

This page was first written by hand on 2026-06-24 and reported 210 likely unreferenced files. Media has been moved or removed since then, so that report is out of date. The sections below are a fresh scan of `main` at `d940b6f` (2026-12-19). The original report is kept unchanged at the bottom under [Previous report (2026-06-24)](#previous-report-2026-06-24).

:::

## What "unreferenced" means

A media file (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.mov`, `.mp4`, `.png`, `.svg`, `.webp`) inside `docs/` or `static/` that no page links to or embeds:

- Markdown images and links: `![alt](file.jpg)`, `[label](file.mp4)`, including file names with spaces or parentheses and URL-encoded paths such as `%20`
- HTML or JSX media: `<img>`, `<video>`, `<source>` (`src`, `poster`, `srcset`) and `require('./file.jpg')`
- Site configuration in `docusaurus.config.js` (`favicon`, social card `image`, navbar `logo`)

Relative paths are resolved from the page that contains them, and `/img/...` paths are resolved into `static/img/...`. References are collected from `docs/`, `i18n/`, `src/` and `docusaurus.config.js`. External links (Dropbox and others) are out of scope. File names are listed as plain code, not links, so this page itself does not count as a reference.

Limits of the method: a file can be unreferenced on the site but still used elsewhere (for example in `README.md` on GitHub, noted below), and an unreferenced file can still be raw or archive material worth keeping.

## Summary

| Location  | Media files | Total size | Unreferenced files | Unreferenced size |
| --------- | ----------: | ---------: | -----------------: | ----------------: |
| `docs/`   |         306 |  97.39 MiB |                 43 |         23.65 MiB |
| `static/` |         341 |  59.01 MiB |                300 |         50.68 MiB |
| **Total** |         647 | 156.40 MiB |                343 |         74.32 MiB |

The 43 unreferenced files in `docs/` are exactly the 43 files listed for review in #166. The 300 unreferenced files in `static/` were only partly covered by the side findings in #166 and are inventoried here for the first time.

## Unreferenced media in `docs/` (43 files, 23.65 MiB)

| Folder                                                 | Files |      Size |
| ------------------------------------------------------ | ----: | --------: |
| `docs/00-Problem/`                                     |     1 |  0.77 MiB |
| `docs/01-outsourcing-engineering/AssemBLYA/`           |     1 |  0.00 MiB |
| `docs/01-outsourcing-engineering/powerbank/`           |     9 |  1.59 MiB |
| `docs/charging-station/inspiration/FLMan/`             |     3 |  0.43 MiB |
| `docs/charging-station/inspiration/bumblebee-booster/` |     5 |  0.79 MiB |
| `docs/charging-station/wb-vs-ecoflow/`                 |     1 |  0.18 MiB |
| `docs/reports/nl-wires/`                               |     7 |  6.55 MiB |
| `docs/reports/wires/`                                  |    16 | 13.33 MiB |

By type: `.jpg` 40, `.mp4` 1, `.png` 2.

### Complete list

#### `docs/00-Problem/` (1)

| File         |    Size | Notes                                                         |
| ------------ | ------: | ------------------------------------------------------------- |
| `UA-map.png` | 790 KiB | identical copy of `static/img/UA-map.png` (also unreferenced) |

#### `docs/01-outsourcing-engineering/AssemBLYA/` (1)

| File             | Size | Notes                                                                                                                                                                                                     |
| ---------------- | ---: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2026-06-21.mp4` |  2 B | empty placeholder (2 bytes, a CR LF line ending), not a real video; identical to the 11 empty files in `static/img/assemblya/dissasembling/`; listed in the [MP4 media manifest](./mp4-media-manifest.md) |

#### `docs/01-outsourcing-engineering/powerbank/` (9)

| File                               |    Size | Notes |
| ---------------------------------- | ------: | ----- |
| `1000238031.jpg`                   | 196 KiB | —     |
| `1000238033.jpg`                   | 177 KiB | —     |
| `1000238034.jpg`                   | 160 KiB | —     |
| `1000238035.jpg`                   | 194 KiB | —     |
| `1000238036.jpg`                   | 241 KiB | —     |
| `1000238037.jpg`                   | 186 KiB | —     |
| `1000238038.jpg`                   | 210 KiB | —     |
| `1000238039.jpg`                   | 209 KiB | —     |
| `signal-2026-06-14-113118_002.png` |  57 KiB | —     |

#### `docs/charging-station/inspiration/FLMan/` (3)

| File             |    Size | Notes                                                                                                             |
| ---------------- | ------: | ----------------------------------------------------------------------------------------------------------------- |
| `1000148074.jpg` | 122 KiB | identical copy of `docs/charging-station/inspiration/florida-man/1000148074.jpg`, which the Florida Man page uses |
| `1000148075.jpg` | 159 KiB | identical copy of `docs/charging-station/inspiration/florida-man/1000148075.jpg`, which the Florida Man page uses |
| `1000148076.jpg` | 164 KiB | identical copy of `docs/charging-station/inspiration/florida-man/1000148076.jpg`, which the Florida Man page uses |

#### `docs/charging-station/inspiration/bumblebee-booster/` (5)

| File                          |    Size | Notes |
| ----------------------------- | ------: | ----- |
| `IMG-20250612-WA0171 (1).jpg` | 177 KiB | —     |
| `IMG_20260531_174515_418.jpg` |  98 KiB | —     |
| `IMG_20260531_174527_120.jpg` | 232 KiB | —     |
| `IMG_20260531_174532_386.jpg` | 107 KiB | —     |
| `IMG_20260531_174603_719.jpg` | 190 KiB | —     |

#### `docs/charging-station/wb-vs-ecoflow/` (1)

| File                      |    Size | Notes |
| ------------------------- | ------: | ----- |
| `IMG-20251222-WA0029.jpg` | 188 KiB | —     |

#### `docs/reports/nl-wires/` (7)

| File                 |     Size | Notes |
| -------------------- | -------: | ----- |
| `1000238640 (1).jpg` |  799 KiB | —     |
| `1000238641 (1).jpg` | 1.00 MiB | —     |
| `1000238642 (1).jpg` |  936 KiB | —     |
| `1000238643 (1).jpg` |  871 KiB | —     |
| `1000238644 (1).jpg` | 1.02 MiB | —     |
| `1000238645 (1).jpg` |  930 KiB | —     |
| `1000238646 (1).jpg` | 1.07 MiB | —     |

#### `docs/reports/wires/` (16)

| File                 |     Size | Notes                                                                         |
| -------------------- | -------: | ----------------------------------------------------------------------------- |
| `1000238598 (1).jpg` | 1001 KiB | identical copy of `docs/reports/wires/1000238598.jpg` (both unreferenced)     |
| `1000238598.jpg`     | 1001 KiB | identical copy of `docs/reports/wires/1000238598 (1).jpg` (both unreferenced) |
| `1000238604.jpg`     |  597 KiB | —                                                                             |
| `1000238621.jpg`     |  923 KiB | —                                                                             |
| `1000238622.jpg`     |  701 KiB | —                                                                             |
| `1000238623.jpg`     | 1004 KiB | —                                                                             |
| `1000238624.jpg`     |  765 KiB | —                                                                             |
| `1000238625.jpg`     |  886 KiB | —                                                                             |
| `1000238626.jpg`     |  891 KiB | —                                                                             |
| `1000238627.jpg`     |  826 KiB | —                                                                             |
| `1000238628.jpg`     |  963 KiB | —                                                                             |
| `1000238635.jpg`     |  961 KiB | —                                                                             |
| `1000238636.jpg`     |  802 KiB | —                                                                             |
| `1000238637.jpg`     |  846 KiB | —                                                                             |
| `1000238638.jpg`     |  684 KiB | —                                                                             |
| `1000238639.jpg`     |  798 KiB | —                                                                             |

## Unreferenced media in `static/` (300 files, 50.68 MiB)

Files in `static/` are copied to the published site as-is, so unreferenced files there are still publicly reachable by URL even though no page shows them.

| Folder                                 | Files |      Size |
| -------------------------------------- | ----: | --------: |
| `static/img/ (top level)`              |     9 |  8.26 MiB |
| `static/img/assemblya/`                |   273 | 38.45 MiB |
| `static/img/y-completed-cases/01-2-3/` |     3 |  0.75 MiB |
| `static/zombie/`                       |    15 |  3.22 MiB |

### `static/img/` top level

| File                                                     |     Size | Notes                                                                                                                                   |
| -------------------------------------------------------- | -------: | --------------------------------------------------------------------------------------------------------------------------------------- |
| `static/img/ChatGPT Image Jun 24, 2026, 09_58_36 PM.png` | 1.83 MiB | identical copy of `static/img/fe-logo.png` (also unreferenced)                                                                          |
| `static/img/UA-map.png`                                  |  790 KiB | identical copy of `docs/00-Problem/UA-map.png` (also unreferenced)                                                                      |
| `static/img/_8329469395695709308_n.jpg`                  |  195 KiB | —                                                                                                                                       |
| `static/img/ai-is-stupid.png`                            |  747 KiB | shown in the repository `README.md` on GitHub, so not unused; identical copy of `static/img/jonny-ive-be-proud.png` (also unreferenced) |
| `static/img/concept-whiteboard.png`                      | 1.03 MiB | shown in the repository `README.md` on GitHub, so not unused                                                                            |
| `static/img/fe-logo.png`                                 | 1.83 MiB | identical copy of `static/img/ChatGPT Image Jun 24, 2026, 09_58_36 PM.png` (also unreferenced)                                          |
| `static/img/jonny-ive-be-proud.png`                      |  747 KiB | shown in the repository `README.md` on GitHub, so not unused; identical copy of `static/img/ai-is-stupid.png` (also unreferenced)       |
| `static/img/power-station-with-images.png`               |  662 KiB | shown in the repository `README.md` on GitHub, so not unused                                                                            |
| `static/img/simple-schema-whiteboard.png`                |  519 KiB | shown in the repository `README.md` on GitHub, so not unused                                                                            |

Five of these nine files are embedded in `README.md`, which is outside the scanned sources, so only four top-level files are unused everywhere: `static/img/ChatGPT Image Jun 24, 2026, 09_58_36 PM.png`, `static/img/UA-map.png`, `static/img/_8329469395695709308_n.jpg` and `static/img/fe-logo.png`.

### `static/img/assemblya/`

All 273 media files in `static/img/assemblya/` are unreferenced. They were kept when the AssemBLYA docs section was removed and are still published under `/img/assemblya/`. Together they hold 205 distinct contents, so 68 files are byte-identical copies of another file in the same folder. The 11 files `static/img/assemblya/dissasembling/dissasembling-01-img1.jpg` to `dissasembling-01-img11.jpg` are 2-byte empty placeholders, the same content as `docs/01-outsourcing-engineering/AssemBLYA/2026-06-21.mp4`. The full file list is not repeated here; `git ls-files static/img/assemblya` lists it.

### `static/img/y-completed-cases/01-2-3/`

| File                                                  |    Size | Notes                                                                                                        |
| ----------------------------------------------------- | ------: | ------------------------------------------------------------------------------------------------------------ |
| `static/img/y-completed-cases/01-2-3/01-2-3-img1.jpg` | 268 KiB | identical copy of `static/img/y-completed-cases/02-number-two/02-number-two-img13.jpg`, which case pages use |
| `static/img/y-completed-cases/01-2-3/01-2-3-img2.jpg` | 235 KiB | identical copy of `static/img/y-completed-cases/02-number-two/02-number-two-img14.jpg`, which case pages use |
| `static/img/y-completed-cases/01-2-3/01-2-3-img3.jpg` | 260 KiB | identical copy of `static/img/y-completed-cases/02-number-two/02-number-two-img15.jpg`, which case pages use |

### `static/zombie/`

All 15 files in `static/zombie/` are unreferenced. The folder name matches the docs page `docs/communication/zombie/questions.md` (Fundraising campaign questions), but that page does not embed these images.

| File                                                                   |    Size |
| ---------------------------------------------------------------------- | ------: |
| `static/zombie/1781387680130.jpg`                                      | 236 KiB |
| `static/zombie/1781387685412.jpg`                                      | 221 KiB |
| `static/zombie/1781387693759.jpg`                                      | 351 KiB |
| `static/zombie/532425790_17964250982953154_8091378586283513665_n.jpg`  | 119 KiB |
| `static/zombie/532550094_122169455792568904_5876447299759983919_n.jpg` | 108 KiB |
| `static/zombie/533169068_17964250973953154_7046915152334782214_n.jpg`  | 174 KiB |
| `static/zombie/533227822_17964251024953154_2652920284201681128_n.jpg`  |  88 KiB |
| `static/zombie/533246955_17964250970953154_4071837259150348659_n.jpg`  | 102 KiB |
| `static/zombie/533387678_17964250955953154_3124778131933443504_n.jpg`  | 157 KiB |
| `static/zombie/597819005_122184581648568904_2398699947897228771_n.jpg` |  51 KiB |
| `static/zombie/660371468_122198116778568904_8978766832863830596_n.jpg` | 260 KiB |
| `static/zombie/710079027_122206033706568904_5710581607615820207_n.jpg` | 148 KiB |
| `static/zombie/710118270_122206033646568904_384791739444033482_n.jpg`  | 283 KiB |
| `static/zombie/724313258_122208008438568904_3090180778702736052_n.jpg` | 193 KiB |
| `static/zombie/725050831_122208012278568904_3010738839592629757_n.jpg` | 803 KiB |

## Recommended next steps

Each step is a separate small PR and needs the owner's decision in #166 first. Nothing here is done automatically.

1. **Decide per file in #166.** For each of the 43 `docs/` files, choose _keep and link_, _move_ (out of the published tree or to external storage) or _delete_.
2. **Exact duplicates first (lowest risk).** These unreferenced files are byte-identical to a copy that is kept elsewhere:
   - `docs/charging-station/inspiration/FLMan/1000148074.jpg`, `1000148075.jpg`, `1000148076.jpg` (copies of the referenced `florida-man/` files)
   - one of `docs/reports/wires/1000238598.jpg` and `docs/reports/wires/1000238598 (1).jpg`
   - `docs/00-Problem/UA-map.png` or `static/img/UA-map.png` (both unreferenced; keep one if the map is wanted)
   - `static/img/y-completed-cases/01-2-3/01-2-3-img1.jpg` to `01-2-3-img3.jpg` (copies of referenced `02-number-two` images)
3. **Empty placeholders.** `docs/01-outsourcing-engineering/AssemBLYA/2026-06-21.mp4` and the 11 empty files in `static/img/assemblya/dissasembling/` contain no image or video data. Update the MP4 media manifest row if the placeholder is removed.
4. **Galleries to review.** `docs/01-outsourcing-engineering/powerbank/` (9), `docs/charging-station/inspiration/bumblebee-booster/` (5), `docs/charging-station/wb-vs-ecoflow/` (1), `docs/reports/nl-wires/` (7) and `docs/reports/wires/` (16) hold photos that could be linked from the related pages instead of removed.
5. **`static/img/assemblya/` (273 files, ~38.45 MiB).** Decide whether to keep this archive published, move it out of `static/`, or deduplicate it. Because it is the largest unreferenced set, handle it in its own PR.
6. **`static/zombie/` (15 files) and the unused top-level `static/img/` files.** Decide whether they belong to a future page; otherwise treat them like the other unreferenced media.
7. **Keep this page current.** Re-run the scan after media moves, and repeat the same method (links, images, HTML/JSX `src`, `require()`, config values) so file names with parentheses or spaces are not missed.

## Previous report (2026-06-24)

The original hand-written report is kept below for history. Its numbers and file paths are from 2026-06-24 and no longer match `main`; use the refreshed sections above.

## Unreferenced media audit

This report identifies media files that are likely not referenced by any Markdown document in `docs/`.

It is an audit only. Do not delete files from this report without a follow-up review PR.

### Method

The scan checked media files under `docs/` with these extensions:

- `.avif`
- `.gif`
- `.jpeg`
- `.jpg`
- `.mov`
- `.mp4`
- `.png`
- `.svg`
- `.webp`

It compared those files against Markdown references using:

- Markdown image syntax: `![alt](file.jpg)`
- Markdown link syntax: `[label](file.mp4)`
- HTML media syntax: `<img src="...">`, `<video src="...">`, `<source src="...">`

The result is conservative but not perfect:

- A file can be listed as unreferenced even if it is used by custom code outside Markdown.
- A file can be listed as unreferenced if it is intended as raw/archive material.
- Dropbox and other external URLs are ignored because they are already outside the repository.

### Summary

Current scan results:

| Metric                          | Count / size |
| ------------------------------- | -----------: |
| Total docs media files scanned  |          648 |
| Total docs media size scanned   |   ~143.4 MiB |
| Likely unreferenced media files |          210 |
| Likely unreferenced media size  |   ~115.4 MiB |

### Likely unreferenced media by type

| Type    | Count |      Size |
| ------- | ----: | --------: |
| `.mp4`  |     8 | ~97.9 MiB |
| `.jpg`  |   160 | ~15.5 MiB |
| `.jpeg` |    27 |  ~1.6 MiB |
| `.webp` |     4 |  ~0.3 MiB |
| `.png`  |    11 |  ~0.1 MiB |

### Likely unreferenced media by top-level docs folder

| Folder                             | Count |       Size |
| ---------------------------------- | ----: | ---------: |
| `docs/charging-station/`           |    52 | ~110.6 MiB |
| `docs/01-outsourcing-engineering/` |   135 |   ~3.7 MiB |
| `docs/team/`                       |    16 |   ~1.0 MiB |
| `docs/images/`                     |     6 |   ~0.2 MiB |
| `docs/00-Problem/`                 |     1 |   ~0.0 MiB |

### Highest-impact cleanup batches

#### 1. Move local MP4 files to Dropbox

These files are the largest likely unreferenced set and should be handled through the MP4 migration manifest before deletion:

| File                                                                                |      Size |
| ----------------------------------------------------------------------------------- | --------: |
| `docs/charging-station/01-2/1000235681.mp4`                                         | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/00/1000235681.mp4`                         | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/1000235681.mp4`                     | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/01/signal-2026-06-13-015234_016.mp4`       | ~12.7 MiB |
| `docs/charging-station/13c82aa9-971d-40a/signal-2025-05-23-10-54-15-840.mp4`        |  ~7.2 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/signal-2025-05-23-10-54-15-840.mp4` |  ~7.2 MiB |
| `docs/01-outsourcing-engineering/powerbank/signal-2026-06-14-113056_002.mp4`        |  ~2.9 MiB |

Recommended PR sequence:

1. Add Dropbox URLs to `docs/maintainers/mp4-media-manifest.md`.
2. Replace any local filename notes with Dropbox links.
3. Delete local MP4 files in a separate PR.

#### 2. Review completed-case duplicate media

The largest image-heavy candidates are in completed-case folders:

| Folder                                            | Likely unreferenced count |      Size |
| ------------------------------------------------- | ------------------------: | --------: |
| `docs/charging-station/Y-completed-cases/01-2-3/` |                         8 | ~35.9 MiB |
| `docs/charging-station/Y-completed-cases/00/`     |                         2 | ~24.0 MiB |
| `docs/charging-station/Y-completed-cases/01/`     |                        25 | ~19.2 MiB |

Recommended PR sequence:

1. Compare each candidate file with the canonical completed-case pages.
2. Keep only media referenced by the canonical case docs.
3. Delete duplicates or archive raw extras outside the published docs tree.

#### 3. Review small gallery/archive folders

These are lower-risk batches after the MP4 and completed-case work:

| Folder                                                 | Likely unreferenced count |     Size |
| ------------------------------------------------------ | ------------------------: | -------: |
| `docs/01-outsourcing-engineering/powerbank/`           |                        10 | ~2.9 MiB |
| `docs/team/our-lab/`                                   |                        16 | ~1.0 MiB |
| `docs/01-outsourcing-engineering/big-powerpunk/`       |                         4 | ~0.8 MiB |
| `docs/charging-station/inspiration/FLMan/`             |                         3 | ~0.4 MiB |
| `docs/charging-station/inspiration/bumblebee-booster/` |                         5 | ~0.4 MiB |
| `docs/images/`                                         |                         6 | ~0.2 MiB |

### Largest likely unreferenced files

| File                                                                                |      Size |
| ----------------------------------------------------------------------------------- | --------: |
| `docs/charging-station/01-2/1000235681.mp4`                                         | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/00/1000235681.mp4`                         | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/1000235681.mp4`                     | ~22.7 MiB |
| `docs/charging-station/Y-completed-cases/01/signal-2026-06-13-015234_016.mp4`       | ~12.7 MiB |
| `docs/charging-station/13c82aa9-971d-40a/signal-2025-05-23-10-54-15-840.mp4`        |  ~7.2 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/signal-2025-05-23-10-54-15-840.mp4` |  ~7.2 MiB |
| `docs/01-outsourcing-engineering/powerbank/signal-2026-06-14-113056_002.mp4`        |  ~2.9 MiB |
| `docs/charging-station/Y-completed-cases/01/1000235657.jpg`                         |  ~2.7 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/1000235657.jpg`                     |  ~2.7 MiB |
| `docs/charging-station/Y-completed-cases/01/1000235560.jpg`                         |  ~2.0 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/1000235560.jpg`                     |  ~2.0 MiB |
| `docs/charging-station/Y-completed-cases/00/0b05-1_all_12078.jpg`                   |  ~1.4 MiB |
| `docs/charging-station/Y-completed-cases/01/1000235580.jpg`                         |  ~1.4 MiB |
| `docs/charging-station/Y-completed-cases/01-2-3/1000235580.jpg`                     |  ~1.4 MiB |

### Proposed next PRs

1. **MP4 URL PR**: add Dropbox URLs to the MP4 manifest.
2. **MP4 removal PR**: delete local MP4 files after URL review.
3. **Completed-case media cleanup PR**: remove unreferenced duplicate case media.
4. **Team/lab media cleanup PR**: review `docs/team/our-lab/`.
5. **Archive folder cleanup PR**: review small unreferenced galleries under `01-outsourcing-engineering` and `charging-station/inspiration`.
