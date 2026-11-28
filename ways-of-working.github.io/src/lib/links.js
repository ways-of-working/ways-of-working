// Resolves relative Markdown links, written for the GitHub directory layout
// (README.md at the root, doc/<slug>/index.md), to site URLs. Plain JS, so
// tests/links.test.mjs can exercise it with node --test.

/**
 * @param {string} href the link as written in the Markdown
 * @param {string} sourcePath the page's source path in the repository, e.g. "README.md" or "doc/chat/index.md"
 * @param {Set<string>} slugs the doc slugs the site has a page for
 * @param {string} sourceUrl base URL of the repository's files, for links to files the site does not publish
 * @returns {string} the site URL (or a repository URL), unchanged for absolute links and in-page anchors
 */
export function resolveLink(href, sourcePath, slugs, sourceUrl) {
	if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) return href;
	const [target, fragment] = href.split('#');
	const hash = fragment ? `#${fragment}` : '';
	let path;
	try {
		path = decodeURI(new URL(target, `http://x/${sourcePath}`).pathname);
	} catch {
		return href;
	}
	const parts = path.split('/').filter(Boolean);
	// "…/index.md" and "…/README.md" name their directory; "x.md" names the page "x".
	const last = parts.at(-1) ?? '';
	if (/^(index|README)\.md$/i.test(last)) parts.pop();
	else if (last.endsWith('.md')) parts[parts.length - 1] = last.slice(0, -3);
	if (parts.length === 0) return `/${hash}`;
	if (parts.length === 1 && parts[0] === 'doc') return `/doc/${hash}`;
	if (parts.length === 2 && parts[0] === 'doc' && slugs.has(parts[1])) return `/doc/${parts[1]}/${hash}`;
	// A link that forgot the "doc/" prefix, e.g. "[x](some-article)" in the README.
	if (parts.length === 1 && slugs.has(parts[0])) return `/doc/${parts[0]}/${hash}`;
	// Anything else (an image, a file the site does not publish): the repository copy.
	return `${sourceUrl}/${encodeURI(path.replace(/^\//, ''))}${hash}`;
}
