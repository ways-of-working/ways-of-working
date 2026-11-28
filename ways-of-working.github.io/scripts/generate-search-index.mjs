#!/usr/bin/env node
// Writes static/search/<code>.json per locale: its home page and its topics.
// A locale's file holds only that locale's pages, so /<code>/?<query> never
// matches another locale.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { headingsOf, plainText, titleOf } from '../src/lib/markdown.js';
import { locales, site } from './content.mjs';

const dir = path.join(site, 'static/search');
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
for (const { code, home, docs } of locales) {
	const records = [
		{ id: 'index', title: titleOf(home, code), url: `/${code}/`, headings: headingsOf(home).slice(1), text: plainText(home) },
		...docs.map((d) => ({ id: d.slug, title: d.title, url: d.url, headings: headingsOf(d.md).slice(1), text: plainText(d.md) }))
	];
	const json = JSON.stringify({ locale: code, records });
	writeFileSync(path.join(dir, `${code}.json`), json);
	console.log(`search-index: ${code}: ${records.length} records, ${(Buffer.byteLength(json) / 1024).toFixed(0)} KB`);
}
