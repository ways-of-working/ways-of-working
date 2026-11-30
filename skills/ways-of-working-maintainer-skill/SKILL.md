---
name: ways-of-working-maintainer-skill
description: Maintain the ways-of-working repository - add or edit a topic or source article under locales/en-us, add or complete a locale and its translation, keep the root README mirrored, regenerate and verify the SvelteKit website (ways-of-working.github.io), and publish the site subtree. Use when changing this repo's content, locales, spec/locale rules, or site, or reviewing a contributor PR. Not for coaching a team on its ways of working - see ways-of-working-skill.
---

# ways-of-working maintainer skill

A content-and-translation repo (tips on how teams work together) with an
embedded SvelteKit site. There is no root `AGENTS.md`/`CLAUDE.md`; guidance lives in
`spec/locale/index.md` (locale rules) and `ways-of-working.github.io/AGENTS.md` (site rules).

## Canonical guidance

- `spec/locale/index.md` - locale table, layout, peer ids, slugs, per-locale spelling and tone rules (formal address per language), verification list. Read before translating.
- `ways-of-working.github.io/AGENTS.md` and its `README.md` - stack, generated files, publishing.
- `plan.md` / `tasks.md` - **stale**: written for a "Digital Health & Care" book under `doc/`, which no longer exists in the repo (`doc/` is empty, nothing tracked). Do not execute those tasks without confirming with the owner.
- `CITATION.cff`, `CODE_OF_CONDUCT.md`, `cspell.json` (small project word list), `llms.txt` (a concatenated content dump at root, not the site's generated llms file).

## Layout

```
README.md                      mirrors locales/en-us/index.md, with links prefixed locales/en-us/
locales/<code>/index.md        locale home (README.md symlink, .locale-peer-id, sitemap.xml generated)
locales/<code>/<slug>/index.md one topic each (README.md symlink, .locale-peer-id)
spec/locale/index.md           locale spec
assets/images, README.png      images
tools/gen_sitemap.py           sitemap tooling;  sitemap.xml, sitemaps/ at root
ways-of-working.github.io/     SvelteKit 3 static site (Lily Design System, pnpm, Node 26+)
.github/workflows/             site.yml (build+verify on push/PR), publish-site.yml (subtree publish)
```

Source locale is `en-us` (American spelling); `en-gb`/`en-001` use British spelling; many other locales (cy, zh, hi, ar, es, de, id, ru, fr, ja, ko, bn) have translated slugs. `-001` and sibling regional locales are often copies of a base locale (see the spec table).

## Rules

- Edit `locales/en-us` first, then translate; keep the root `README.md` in step with `locales/en-us/index.md`.
- Each topic dir: `index.md`, `README.md` symlink to it (`ln -s index.md README.md`), `.locale-peer-id` (32 lowercase hex chars + newline, identical across locales for the same topic, generate once). Slugs are per locale; nothing may assume they match.
- Follow the per-locale spelling/register rules in `spec/locale/index.md`; keep proper nouns and cited titles as written; NFC-normalize non-Latin slugs.
- Never hand-edit generated site files (`src/content/`, peer id JSON, search index, sitemaps, llms); edit `locales/` and re-sync with `pnpm run content`. All site UI strings go through `ui(code)` in `src/lib/i18n.js`. Themes come from `@lilydesignsystem/themes` via `scripts/copy-themes.mjs`; no custom themes. Header controls come only from `@lilydesignsystem/svelte-picker-bar`.
- Add a new locale: create `locales/<code>/` with every topic, register it in `src/lib/locales.js` (and UI strings in `i18n.js`), add a row to the spec table, run `pnpm run content`.
- Keep historical source articles verbatim except navigation/typo fixes.

## Build, test, check (in `ways-of-working.github.io/`)

```sh
pnpm install
pnpm run content     # sync locales into the site
pnpm test            # node --test tests/*.test.mjs
pnpm run check       # svelte-kit sync + svelte-check
pnpm run build       # generate (themes, search index, sitemap, llms) + vite build
pnpm run verify      # check built pages
pnpm run a11y        # axe-core; run for any visual change
```

CI `.github/workflows/site.yml` builds and verifies on every push and PR.

## Publish

`publish-site.yml` pushes the site subtree on pushes to `main` touching `ways-of-working.github.io/`. By hand from the repo root:
`git subtree push --prefix=ways-of-working.github.io git@github.com:ways-of-working/ways-of-working.github.io.git main`.
The site repo's `deploy.yml` then builds GitHub Pages. No versioned releases or package publishing exist; the README header's `version`/`updated` comment is stale (2022) unless you update it.

## Pitfalls

- Working tree may hold other sessions' uncommitted work; stage by path, do not stash/reset.
- Never force-push or rewrite history unless asked.
- Do not describe or link the removed digital-health book.
- Copying a `README.md` instead of symlinking forks content.
