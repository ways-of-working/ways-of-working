// Reads src/content/locales/ for the generator scripts (the files the site renders).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { firstParagraph, titleOf } from '../src/lib/markdown.js';
import { LOCALES } from '../src/lib/locales.js';

export const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = path.join(site, 'src/content/locales');

/** Each locale's home page Markdown and topics (sorted by title, as the site sorts them). */
export const locales = LOCALES.map((code) => {
	const dir = path.join(content, code);
	const home = readFileSync(path.join(dir, 'index.md'), 'utf8');
	const docs = readdirSync(dir, { withFileTypes: true })
		.filter((e) => e.isDirectory() && existsSync(path.join(dir, e.name, 'index.md')))
		.map((e) => {
			const md = readFileSync(path.join(dir, e.name, 'index.md'), 'utf8');
			return { slug: e.name, md, title: titleOf(md, e.name), description: firstParagraph(md), url: `/${code}/${e.name}/` };
		})
		.sort((a, b) => a.title.localeCompare(b.title, code, { sensitivity: 'base', numeric: true }));
	return { code, home, docs };
});
