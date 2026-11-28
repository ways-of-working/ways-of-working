#!/usr/bin/env node
// Writes static/llms.txt (https://llmstxt.org): the site's pages for language models.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { REPOSITORY, SITE_URL } from '../src/lib/site.js';
import { firstParagraph } from '../src/lib/markdown.js';
import { docs, home, site } from './content.mjs';

const txt = [
	'# Ways Of Working',
	'',
	`> ${firstParagraph(home, 400)} Source: ${REPOSITORY}`,
	'',
	'## Articles',
	'',
	...docs.map((d) => `- [${d.title}](${SITE_URL}${d.url})${d.description ? `: ${d.description}` : ''}`),
	'',
	'## Optional',
	'',
	`- [Source repository](${REPOSITORY}): README and Markdown sources (doc/)`,
	''
].join('\n');
writeFileSync(path.join(site, 'static/llms.txt'), txt);
console.log(`llms: ${docs.length} articles`);
