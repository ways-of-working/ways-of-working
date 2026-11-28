// Reads src/content/ for the generator scripts (the same files the site renders).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { firstParagraph, titleOf } from '../src/lib/markdown.js';

export const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = path.join(site, 'src/content');

export const home = readFileSync(path.join(content, 'index.md'), 'utf8');

/** Doc pages sorted by title, as src/lib/server/content.js sorts them. */
export const docs = readdirSync(path.join(content, 'doc'), { withFileTypes: true })
	.filter((e) => e.isDirectory() && existsSync(path.join(content, 'doc', e.name, 'index.md')))
	.map((e) => {
		const md = readFileSync(path.join(content, 'doc', e.name, 'index.md'), 'utf8');
		return { slug: e.name, md, title: titleOf(md, e.name), description: firstParagraph(md), url: `/doc/${e.name}/` };
	})
	.sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true }));
