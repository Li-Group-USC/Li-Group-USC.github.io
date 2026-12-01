# Li Research Group website

Redesign of <https://sites.usc.edu/ligroup/> as a Next.js (React) site. All content was
crawled from the current WordPress site on 2026-10-04 (raw crawl kept in `scratchpad/crawl/`).

## Run locally

```bash
nvm use            # Node 22 (see .nvmrc; Next 16 needs Node ≥ 20.9)
npm install
npm run dev        # http://localhost:3000
```

`npm run build` produces a production build; `npm run typecheck` runs TypeScript.

## Editing content

Everything on the public pages comes from JSON in `data/`. Edit, save, and the dev server reloads.

| File | Drives |
| --- | --- |
| `data/site.json` | Group name, department, contact email, Scholar link |
| `data/people.json` | PI, current members (grouped for ordering), alumni |
| `data/publications.json` | `items` = published (numbered, newest highest), `preprints` = submitted. Inline HTML allowed (`<sub>`, `<em>`; `<strong>` only around Z. Li); `*` after a name marks a corresponding author. Optional `selected`, `note`, `press` |
| `data/research.json` | Research intro and the three areas; `pubs` lists publication `id`s to show under each area |
| `data/news.json` | News posts (`date` as `YYYY-MM-DD`, or `YYYY-MM` / `YYYY` when the day or month is not known; each `date` must be unique) |
| `data/photos.json` | Home-page carousel and Photos page (files in `public/img/photos/`, thumbnails in `public/img/photos/thumbs/`). The first entry is the home-page photo; optional `position` sets the carousel crop, and `fit: "contain"` shows a photo uncropped with blank margins |

Images live in `public/img/`. Keep photos ≤ 1800 px on the long side, and add a ~900 px copy in `thumbs/` for the gallery.

## Deploying

- **GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`
  (one-time setup: repo Settings → Pages → Source: "GitHub Actions"). The base path is picked up automatically.
  To reproduce locally: `STATIC_EXPORT=1 BASE_PATH=/<repo-name> npm run build` writes the static site to `out/`
  (use an empty `BASE_PATH` for an `<org>.github.io` repo or a custom domain).
- **Vercel:** import the repo; no config needed.

## Shareable Claude artifact (for PI review)

`artifact/template.html` is a single-page version of the site with an edit mode. `node scripts/build-artifact.mjs`
fills it with the current `data/*.json` and writes `artifact/dist/li-group-site.html`, which is published as a private
Claude artifact (images go up alongside it as files).

- Edits made in the artifact (text, people, papers, news, alumni, openings, photo captions) are saved to the artifact's
  shared store, one document per section under `content/`, with a log under `edits/`. They are **not** written back
  here automatically: ask Claude to read the artifact's store and merge the changes into `data/*.json`.
- After syncing and republishing, clear `content/` so the store doesn't override the new defaults.
- To let someone save edits, share the artifact with them by email as an **Editor**. Sharing by public link
  turns outside editors into read-only viewers.

## Content notes (for review)

**Publications** (`data/publications.json`, 52 papers + 7 preprints)
- Source: Zhenglu Li's CV (November 30, 2026). Papers and preprints share one list, numbered 1–59: published papers in CV order, preprints strictly by arXiv number (the CV's preprint order is not reliable)
  (`n` in both `items` and `preprints`). CV entries that are "submitted" with no arXiv number (CV #51, #54) are
  left out until they are public, so site numbers above 50 run one or two below the CV's (site #59 = CV #61).
- Journal citations were checked against Crossref and preprints against arXiv. Where the published record is newer
  than the CV it is used: #48 (Commun. Mater.) and #49 (Nature Commun. **17**, 9752) are listed as published.
- Corresponding authors (`*`) come from the CV's underlines; papers with no underline carry no `*`.
- Corrections relative to the CV: #25, #26, #30, #32 and #41 use the published titles; #26 has the published 18-author list
  (the CV omits S. Ding and Z. Kang). The arXiv record of the TDaGW preprint lists H.-C. Hsueh before T. Cao.
- `press` links and `note`s (Editors' Suggestion, Gordon Bell finalist) follow the CV's "News:" lines.
- Excluded: arXiv:2503.04334 (on Scholar, but Zhenglu Li is not an author), and Agents' Last Exam (removed on request).
- Z. Li and Li group students and postdocs are bolded, per paper, following the CV's `*` marks. "Selected" follows the CV's SELECTED tags.

**People**
- New: Namana Venkatareddy and Mingrui Lai (postdocs; photos from Google Scholar, which are low resolution), and Yunshuo
  Tian (Ph.D. student; B.S. Physics UCSB 2026 and photo from LinkedIn). No emails yet.
- Photo crops can be adjusted per person with `photoPosition` in `data/people.json`.

**Copy**: home intro, research-card summaries, page headings, and the Join intro are new short text. Research text has light typo fixes.
