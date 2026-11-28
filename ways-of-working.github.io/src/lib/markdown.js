// Plain-JS Markdown helpers with no Vite or SvelteKit dependencies, shared by
// the server renderer (src/lib/server/content.js) and the generator scripts.

/** Strip HTML comments (the README starts with a metadata comment). @param {string} md */
export const stripComments = (md) => md.replace(/<!--[\s\S]*?-->\s*/g, '');

/** Plain text of Markdown inline syntax. @param {string} s */
export function plain(s) {
	return s
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, '')
		.replace(/[*_`]+/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

/** Plain text of a whole Markdown document, for the search index. @param {string} md */
export function plainText(md) {
	return stripComments(md)
		.replace(/```[^\n]*\n/g, '\n')
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/^\s{0,3}#{1,6}\s+/gm, '')
		.replace(/^\s*[-*+>]\s+/gm, '')
		.replace(/^\s*\d+\.\s+/gm, '')
		.replace(/[|`*_~]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

/** The first H1 as plain text, or `fallback`. @param {string} md @param {string} fallback */
export function titleOf(md, fallback) {
	const m = /^#\s+(.+?)\s*#*\s*$/m.exec(stripComments(md));
	return m ? plain(m[1]) : fallback;
}

/** All headings as plain text, ignoring code fences. @param {string} md */
export function headingsOf(md) {
	let fence = false;
	const out = [];
	for (const line of md.split('\n')) {
		if (line.startsWith('```')) fence = !fence;
		const m = !fence && /^#{1,6}\s+(.+?)\s*#*$/.exec(line);
		if (m) out.push(plain(m[1]));
	}
	return out;
}

/** @param {string} s @param {number} max characters, cut at a word break */
function clip(s, max) {
	if (s.length <= max) return s;
	const cut = s.slice(0, max);
	const space = cut.lastIndexOf(' ');
	return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:]+$/, '') + '…';
}

/**
 * The first prose paragraph (skipping headings, lists, tables, HTML, code), as
 * plain text clipped to `max` characters; else the first list item.
 * @param {string} md @param {number} [max]
 */
export function firstParagraph(md, max = 170) {
	let fence = false;
	let firstItem = '';
	/** @type {string[]} */
	let para = [];
	const done = () => {
		const text = plain(para.join(' '));
		para = [];
		return text.length >= 20 && !/:$/.test(text) ? clip(text, max) : '';
	};
	for (const raw of stripComments(md).split('\n')) {
		const line = raw.trim();
		if (line.startsWith('```')) {
			fence = !fence;
			continue;
		}
		if (fence) continue;
		if (!line) {
			const text = done();
			if (text) return text;
			continue;
		}
		if (/^(#|[-*+]\s|\d+[.)]\s|\||<|>|!\[|---)/.test(line)) {
			para = [];
			const item = /^([-*+]|\d+[.)])\s+(.*)$/.exec(line);
			if (item && !firstItem) {
				const text = plain(item[2]);
				if (text.length >= 20) firstItem = clip(text, max);
			}
			continue;
		}
		para.push(line);
	}
	return done() || firstItem;
}

/** Heading id: letters, marks, numbers, "-" and "_" kept; spaces become "-". @param {string} text */
export function slugify(text) {
	return text
		.trim()
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&')
		.replace(/[^\p{L}\p{M}\p{N}\-_ ]/gu, '')
		.replace(/ /g, '-');
}
