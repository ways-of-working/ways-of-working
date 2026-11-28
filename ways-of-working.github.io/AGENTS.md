# AGENTS.md

Guidance for coding agents working on this website.

- Stack: SvelteKit 3 (adapter-static, everything prerendered, `trailingSlash = 'always'`),
  Svelte 5 runes, Lily Design System Svelte packages from npm (never vendored), pnpm, Node 26+.
- Header controls come only from `@lilydesignsystem/svelte-picker-bar`. Themes: all of the picker
  bar's `DEFAULT_THEMES` with Lily's own names, alphabetical, UK & US national themes moved last
  (`src/lib/data/themes.js`, `sortThemes: false`); stylesheets copied from `@lilydesignsystem/themes`
  by `scripts/copy-themes.mjs`. No custom themes.
  Text sizes: `DEFAULT_SIZES`. Share: copy link, email, LinkedIn, Reddit, Bluesky, Mastodon (mastodonshare.com).
- Content is the parent repository's Markdown, copied into `src/content/` by `pnpm run content`.
  Never edit `src/content/` by hand: edit `../README.md` or `../doc/<slug>/index.md` and re-sync.
- Before finishing: `pnpm test && pnpm run check && pnpm run build && pnpm run verify`, and
  `pnpm run a11y` for any visual change.
- Spelling and style follow the parent repository.
