# ways-of-working.github.io

The website for [Ways Of Working](https://github.com/ways-of-working/ways-of-working),
published at <https://ways-of-working.github.io/>.

Built with [SvelteKit](https://svelte.dev/docs/kit) (static adapter, every page
prerendered), the [Lily Design System](https://lilydesignsystem.com/) Svelte
headless components, and Lily's PickerBar in the header (links, search, theme,
language, text size, share). The same stack as
[decision-records.github.io](https://decision-records.github.io/).

## Content

The pages are the repository's own Markdown:

| Source (parent repository) | Copy (this directory)              | URL             |
| -------------------------- | ---------------------------------- | --------------- |
| `README.md`                | `src/content/index.md`             | `/`             |
| `doc/<slug>/index.md`      | `src/content/doc/<slug>/index.md`  | `/doc/<slug>/`  |
| `README.png`               | `static/README.png`                | `/README.png`   |

Edit the sources, then refresh the copies, which are committed so this
directory builds on its own:

```sh
pnpm run content
```

Relative links written for GitHub (`doc/chat/`, `../mutual/index.md`) are
rewritten to site URLs at build time (`src/lib/links.js`); links to files the
site does not publish go to the file on GitHub.

## Development

Requires Node 26+ and pnpm.

```sh
pnpm install
pnpm run dev       # http://localhost:5173
pnpm run build     # prerenders the site into build/
pnpm run preview   # serves build/
pnpm run check     # svelte-check
pnpm test          # unit tests (link rewriting, search)
pnpm run verify    # no broken internal links or anchors in build/
pnpm run a11y      # axe-core WCAG 2.2 AA in a real browser, every theme (PW_CHANNEL=chrome to use installed Chrome)
```

`pnpm run dev` and `pnpm run build` first run `pnpm run generate`, which copies
the Lily themes from `@lilydesignsystem/themes` into `static/themes/` and
writes `static/search.json`, `static/sitemap.xml`, and `static/llms.txt`
(all gitignored).

## Structure

- `src/routes/+page.svelte`: the home page (the README).
- `src/routes/doc/`: the list of articles, and one page per article.
- `src/routes/search/`: client-side search; the header search goes to `/search/?<query>`.
- `src/lib/server/content.js`: loads and renders the Markdown at build time.
- `src/lib/components/Header.svelte`: brand, nav, and Lily's PickerBar.
- `src/lib/styles/theme.css`: page chrome and prose; the active Lily theme does the rest.

## Publishing

This directory is published to its own repository,
[`ways-of-working/ways-of-working.github.io`](https://github.com/ways-of-working/ways-of-working.github.io),
with `git subtree`. The parent repository's
`.github/workflows/publish-site.yml` does this on every push to `main` that
touches this directory; by hand, from the parent repository's root:

```sh
git subtree push --prefix=ways-of-working.github.io \
  git@github.com:ways-of-working/ways-of-working.github.io.git main
```

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which lands at
the root of the split-out repository, then builds and deploys GitHub Pages. For
the first deployment, set that repository's **Settings → Pages → Build and
deployment → Source** to **GitHub Actions**.
