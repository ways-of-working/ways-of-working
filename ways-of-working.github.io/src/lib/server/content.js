// Server-only: loads and renders the Markdown in src/content/ at build time.
// src/content/ is a copy of the repository's README.md and doc/<slug>/index.md
// files, made by scripts/sync-content.mjs, so this directory builds on its own.
import { Marked } from 'marked';
import { SOURCE_URL } from '#lib/site.js';
import { resolveLink } from '#lib/links.js';
import { firstParagraph, plain, slugify, stripComments, titleOf } from '#lib/markdown.js';

const files = /** @type {Record<string, string>} */ (
	import.meta.glob('/src/content/**/*.md', { query: '?raw', import: 'default', eager: true })
);

/** @typedef {{slug: string, title: string, description: string, source: string}} Doc */

/** Every doc page, sorted by title. @type {Doc[]} */
export const docs = Object.entries(files)
	.flatMap(([key, md]) => {
		const m = /^\/src\/content\/doc\/([^/]+)\/index\.md$/.exec(key);
		return m ? [{ slug: m[1], title: titleOf(md, m[1]), description: firstParagraph(md), source: `doc/${m[1]}/index.md` }] : [];
	})
	.sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true }));

const slugs = new Set(docs.map((d) => d.slug));

/**
 * Render Markdown to HTML with stable heading ids and site-resolved links.
 * @param {string} markdown @param {string} sourcePath
 */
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
			if (token.type === 'link' || token.type === 'image') token.href = resolveLink(token.href, sourcePath, slugs, SOURCE_URL);
		}
	});
	// Raw HTML images (the README's <img src="README.png">) are served from static/.
	const html = marked.parse(stripComments(markdown), { async: false });
	return html.replace(/(<img\s[^>]*src=")(?![a-z]+:|\/)([^"]+)"/gi, (_, pre, src) => `${pre}/${src}"`);
}

/** Drop the first H1: the page template shows the title itself. @param {string} md */
const withoutTitle = (md) => stripComments(md).replace(/^#\s+.*\n/m, '');

/** @param {string} slug */
export function loadDoc(slug) {
	const doc = docs.find((d) => d.slug === slug);
	const md = files[`/src/content/doc/${slug}/index.md`];
	if (!doc || md === undefined) return null;
	return { ...doc, html: render(withoutTitle(md), doc.source) };
}

/** The home page: the README, its title and intro paragraph pulled out as the hero. */
export function loadHome() {
	const md = files['/src/content/index.md'] ?? '# Ways Of Working\n';
	const description = firstParagraph(md, 400);
	// The hero shows the intro paragraph, so drop it from the body below.
	const blocks = withoutTitle(md).split(/\n\s*\n/);
	const intro = blocks.findIndex((b) => plain(b) === description);
	if (intro !== -1) blocks.splice(intro, 1);
	return { title: titleOf(md, 'Ways Of Working'), description, html: render(blocks.join('\n\n'), 'README.md') };
}
