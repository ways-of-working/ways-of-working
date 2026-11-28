#!/usr/bin/env node
// Writes static/sitemap.xml. URLs end in "/" to match trailingSlash = 'always'.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../src/lib/site.js';
import { docs, site } from './content.mjs';

const paths = ['/', '/doc/', ...docs.map((d) => d.url)];
const xml = [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...paths.map((p) => `  <url><loc>${SITE_URL}${encodeURI(p)}</loc></url>`),
	'</urlset>',
	''
].join('\n');
writeFileSync(path.join(site, 'static/sitemap.xml'), xml);
console.log(`sitemap: ${paths.length} URLs`);
