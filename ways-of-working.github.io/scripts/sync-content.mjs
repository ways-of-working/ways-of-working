#!/usr/bin/env node
// Copies the repository's locales into src/content/, so this directory builds
// on its own once `git subtree` splits it out:
//   ../locales/<code>/index.md         -> src/content/locales/<code>/index.md
//   ../locales/<code>/<slug>/index.md  -> src/content/locales/<code>/<slug>/index.md
//   ../README.png                      -> static/README.png
// writes ../locales/<code>/sitemap.xml (the locale's website routes),
// and writes src/lib/locale-pages.json: each locale's peer id and its topics'
// slugs and peer ids (see ../spec/locale/index.md). Runs only inside the
// parent repository; the copies are committed.
//   pnpm run content
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { computeLocaleLabel } from '../src/lib/locale-label.js';
import { SITE_URL } from '../src/lib/site.js';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(site, '..');
const locales = path.join(repo, 'locales');
const out = path.join(site, 'src/content/locales');

if (!existsSync(locales)) {
	console.error('sync-content: ../locales/ not found; run this inside the ways-of-working repository.');
	process.exit(1);
}

const dirs = (/** @type {string} */ dir) =>
	readdirSync(dir, { withFileTypes: true })
		.filter((e) => e.isDirectory())
		.map((e) => e.name)
		.sort();
const peer = (/** @type {string} */ dir) => {
	const f = path.join(dir, '.locale-peer-id');
	const id = existsSync(f) ? readFileSync(f, 'utf8').trim() : '';
	if (!/^[0-9a-f]{32}$/.test(id)) throw new Error(`sync-content: missing or invalid .locale-peer-id in ${path.relative(repo, dir)}`);
	return id;
};

rmSync(out, { recursive: true, force: true });
/** @type {Record<string, {peer: string, label: string, pages: {slug: string, peer: string}[]}>} */
const tree = {};
for (const code of dirs(locales).filter((d) => /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/.test(d))) {
	const src = path.join(locales, code);
	if (!existsSync(path.join(src, 'index.md'))) throw new Error(`sync-content: locales/${code}/index.md is missing`);
	mkdirSync(path.join(out, code), { recursive: true });
	copyFileSync(path.join(src, 'index.md'), path.join(out, code, 'index.md'));
	const pages = [];
	for (const slug of dirs(src)) {
		if (!existsSync(path.join(src, slug, 'index.md'))) continue;
		mkdirSync(path.join(out, code, slug), { recursive: true });
		copyFileSync(path.join(src, slug, 'index.md'), path.join(out, code, slug, 'index.md'));
		pages.push({ slug, peer: peer(path.join(src, slug)) });
	}
	tree[code] = { peer: peer(src), label: computeLocaleLabel(code), pages };
	// locales/<code>/sitemap.xml: the locale's website routes, for readers of the repository.
	const urls = [`/${code}/`, ...pages.map((p) => `/${code}/${p.slug}/`)];
	writeFileSync(
		path.join(src, 'sitemap.xml'),
		['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls.map((u) => `  <url><loc>${SITE_URL}${encodeURI(u)}</loc></url>`), '</urlset>', ''].join('\n')
	);
	console.log(`sync-content: ${code}: index.md and ${pages.length} topics`);
}
writeFileSync(path.join(site, 'src/lib/locale-pages.json'), JSON.stringify(tree, null, '\t') + '\n');
if (existsSync(path.join(repo, 'README.png'))) copyFileSync(path.join(repo, 'README.png'), path.join(site, 'static/README.png'));
