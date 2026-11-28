// Server-only: loads and renders the Markdown in src/content/locales/ at build
// time (a copy of ../locales/ made by scripts/sync-content.mjs).
import { Marked } from 'marked';
import { SOURCE_URL } from '#lib/site.js';
import { resolveLink } from '#lib/links.js';
import { LOCALES } from '#lib/locales.js';
import { firstParagraph, plain, slugify, stripComments, titleOf } from '#lib/markdown.js';

const files = /** @type {Record<string, string>} */ (
	import.meta.glob('/src/content/locales/**/*.md', { query: '?raw', import: 'default', eager: true })
);
/** Repository-root files served from static/. */
const ASSETS = new Set(['README.png']);

/** @typedef {{slug: string, title: string, description: string, source: string}} Doc */

/** Each locale's topics, sorted by title. @type {Record<string, Doc[]>} */
const byLocale = Object.fromEntries(LOCALES.map((code) => [code, /** @type {Doc[]} */ ([])]));
for (const [key, md] of Object.entries(files)) {
	const m = /^\/src\/content\/locales\/([^/]+)\/([^/]+)\/index\.md$/.exec(key);
	if (m && byLocale[m[1]]) byLocale[m[1]].push({ slug: m[2], title: titleOf(md, m[2]), description: firstParagraph(md), source: `locales/${m[1]}/${m[2]}/index.md` });
}
for (const code of LOCALES) byLocale[code].sort((a, b) => a.title.localeCompare(b.title, code, { sensitivity: 'base', numeric: true }));

const slugs = Object.fromEntries(LOCALES.map((code) => [code, new Set(byLocale[code].map((d) => d.slug))]));

/** @param {string} code */
export const docsOf = (code) => byLocale[code] ?? [];

/** @param {string} markdown @param {string} sourcePath */
function render(markdown, sourcePath) {
	const marked = new Marked({ gfm: true });
	/** @type {Map<string, number>} */
	const seen = new Map();
	marked.use({
		renderer: {
			// Code blocks scroll sideways on narrow screens; tabindex makes them reachable by keyboard.
			code({ text, lang }) {
				const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
				const language = lang?.split(/\s/)[0];
				return `<pre tabindex="0"><code${language ? ` class="language-${language}"` : ''}>${escaped}\n</code></pre>\n`;
			},
			heading({ tokens, depth }) {
				const inner = this.parser.parseInline(tokens);
				let id = slugify(inner);
				const n = seen.get(id);
				seen.set(id, (n ?? -1) + 1);
				if (n !== undefined) id = `${id}-${n + 1}`;
				return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
			}
		},
		walkTokens(token) {
			if (token.type === 'link' || token.type === 'image') token.href = resolveLink(token.href, sourcePath, slugs, SOURCE_URL, ASSETS);
		}
	});
	const html = marked.parse(stripComments(markdown), { async: false });
	// Raw HTML images (<img src="../../README.png">) resolve the same way as Markdown links.
	return html.replace(/(<img\s[^>]*src=")([^"]+)"/gi, (_, pre, src) => `${pre}${resolveLink(src, sourcePath, slugs, SOURCE_URL, ASSETS)}"`);
}

/** Drop the first H1: the page template shows the title itself. @param {string} md */
const withoutTitle = (md) => stripComments(md).replace(/^#\s+.*\n/m, '');

/** @param {string} code @param {string} slug */
export function loadDoc(code, slug) {
	const doc = docsOf(code).find((d) => d.slug === slug);
	const md = files[`/src/content/locales/${code}/${slug}/index.md`];
	if (!doc || md === undefined) return null;
	return { ...doc, html: render(withoutTitle(md), doc.source) };
}

/** A locale's home page: its index.md, with the title and intro paragraph pulled out as the hero. @param {string} code */
export function loadHome(code) {
	const md = files[`/src/content/locales/${code}/index.md`];
	if (md === undefined) return null;
	const description = firstParagraph(md, 400);
	const blocks = withoutTitle(md).split(/\n\s*\n/);
	const intro = blocks.findIndex((b) => plain(b) === description);
	if (intro !== -1) blocks.splice(intro, 1);
	return { title: titleOf(md, 'Ways Of Working'), description, html: render(blocks.join('\n\n'), `locales/${code}/index.md`) };
}
