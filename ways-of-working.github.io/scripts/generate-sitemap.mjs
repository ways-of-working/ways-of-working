#!/usr/bin/env node
// Writes static/sitemap.xml (every locale's pages) and static/<code>/sitemap.xml
// (one locale's pages). URLs end in "/" to match trailingSlash = 'always'.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../src/lib/site.js';
import { locales, site } from './content.mjs';

const xml = (/** @type {string[]} */ paths) =>
	[
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...paths.map((p) => `  <url><loc>${SITE_URL}${encodeURI(p)}</loc></url>`),
		'</urlset>',
		''
	].join('\n');

const all = [];
for (const { code, docs } of locales) {
	const paths = [`/${code}/`, ...docs.map((d) => d.url)];
	mkdirSync(path.join(site, 'static', code), { recursive: true });
	writeFileSync(path.join(site, 'static', code, 'sitemap.xml'), xml(paths));
	all.push(...paths);
}
writeFileSync(path.join(site, 'static/sitemap.xml'), xml(all));
console.log(`sitemap: ${all.length} URLs in ${locales.length} locale(s)`);
