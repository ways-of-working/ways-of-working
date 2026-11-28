// Client-side search over static/search.json (see scripts/generate-search-index.mjs).

/** @param {string} s */
const normalize = (s) => s.normalize('NFKC').toLocaleLowerCase('en');

/** Word tokens of `text`. @param {string} text @returns {string[]} */
export function tokenize(text) {
	return normalize(text).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
}

/** Decode the part of location.search after "?"; never throws. @param {string} search */
export function queryFromSearch(search) {
	const raw = (search.startsWith('?') ? search.slice(1) : search).replace(/\+/g, ' ');
	try {
		return decodeURIComponent(raw).trim();
	} catch {
		return raw.trim();
	}
}

/** @param {string} q @param {string[]} tokens */
function tokenMatches(q, tokens) {
	// Substring matches only for query tokens of 3+ characters; shorter ones must be prefixes.
	return tokens.some((t) => t.startsWith(q) || (q.length >= 3 && t.includes(q)));
}

/** @typedef {{id: string, title: string, url: string, headings: string[], text: string}} SearchRecord */

/**
 * Records matching every query token, best first: a title match scores 100,
 * a heading match 10, a body match 1.
 * @param {{records: SearchRecord[]}} index @param {string} query
 */
export function search(index, query) {
	const queryTokens = tokenize(query);
	if (queryTokens.length === 0) return [];
	const results = [];
	for (const record of index.records) {
		const title = tokenize(record.title);
		const headings = tokenize(record.headings.join(' '));
		const body = tokenize(record.text);
		let score = 0;
		let all = true;
		for (const q of queryTokens) {
			if (tokenMatches(q, title)) score += 100;
			else if (tokenMatches(q, headings)) score += 10;
			else if (tokenMatches(q, body)) score += 1;
			else {
				all = false;
				break;
			}
		}
		if (all) results.push({ record, score });
	}
	results.sort((a, b) => b.score - a.score || a.record.title.localeCompare(b.record.title, 'en'));
	return results.map((r) => ({ ...r.record, score: r.score, snippet: snippet(r.record.text, queryTokens) }));
}

/** Text around the first body occurrence of any query token. @param {string} text @param {string[]} queryTokens */
export function snippet(text, queryTokens, width = 160) {
	const lower = normalize(text);
	let at = -1;
	for (const q of queryTokens) {
		const i = lower.indexOf(q);
		if (i !== -1 && (at === -1 || i < at)) at = i;
	}
	if (at === -1) return text.slice(0, width);
	const start = Math.max(0, at - Math.floor(width / 3));
	const end = Math.min(text.length, start + width);
	return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}
