#!/usr/bin/env node
// Writes static/sitemap.xml (a sitemap index listing every locale's sitemap)
// and static/<code>/sitemap.xml (one locale's pages, each with hreflang links
// to its versions in every locale). URLs end in "/" to match
// trailingSlash = 'always'. Runs on every build (pnpm run generate).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../src/lib/site.js';
import { TREE } from '../src/lib/locales.js';
import { localeSitemap, sitemapIndex } from '../src/lib/sitemap.js';
import { site } from './content.mjs';

let urls = 0;
for (const code of Object.keys(TREE).sort()) {
	mkdirSync(path.join(site, 'static', code), { recursive: true });
	writeFileSync(path.join(site, 'static', code, 'sitemap.xml'), localeSitemap(TREE, code, SITE_URL));
	urls += 1 + TREE[code].pages.length;
}
writeFileSync(path.join(site, 'static/sitemap.xml'), sitemapIndex(TREE, SITE_URL));
console.log(`sitemap: index of ${Object.keys(TREE).length} locale sitemap(s), ${urls} URLs`);
