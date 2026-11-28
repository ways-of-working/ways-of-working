#!/usr/bin/env node
// Writes static/llms.txt (https://llmstxt.org): the default locale's pages, and the other locales.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { REPOSITORY, SITE_URL } from '../src/lib/site.js';
import { DEFAULT_LOCALE } from '../src/lib/locales.js';
import { firstParagraph } from '../src/lib/markdown.js';
import { locales, site } from './content.mjs';

const main = locales.find((l) => l.code === DEFAULT_LOCALE) ?? locales[0];
const others = locales.filter((l) => l !== main);
const txt = [
	'# Ways Of Working',
	'',
	`> ${firstParagraph(main.home, 400)} Source: ${REPOSITORY}`,
	'',
	'## Articles',
	'',
	...main.docs.map((d) => `- [${d.title}](${SITE_URL}${d.url})${d.description ? `: ${d.description}` : ''}`),
	'',
	'## Optional',
	'',
	...others.map((l) => `- [${l.code}](${SITE_URL}/${l.code}/): this site in ${l.code}`),
	`- [Source repository](${REPOSITORY}): Markdown sources by locale (locales/<code>/)`,
	''
].join('\n');
writeFileSync(path.join(site, 'static/llms.txt'), txt);
console.log(`llms: ${main.docs.length} articles`);
