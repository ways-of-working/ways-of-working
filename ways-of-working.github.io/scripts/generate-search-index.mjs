#!/usr/bin/env node
// Writes static/search.json: one record per doc page, plus the home page.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { headingsOf, plainText, titleOf } from '../src/lib/markdown.js';
import { docs, home, site } from './content.mjs';

const records = [
	{ id: 'index', title: titleOf(home, 'Ways Of Working'), url: '/', headings: headingsOf(home).slice(1), text: plainText(home) },
	...docs.map((d) => ({ id: d.slug, title: d.title, url: d.url, headings: headingsOf(d.md).slice(1), text: plainText(d.md) }))
];
const json = JSON.stringify({ records });
writeFileSync(path.join(site, 'static/search.json'), json);
console.log(`search-index: ${records.length} records, ${(Buffer.byteLength(json) / 1024).toFixed(0)} KB`);
