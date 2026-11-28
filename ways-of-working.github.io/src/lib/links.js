// Resolves relative Markdown links, written for the GitHub directory layout
// (locales/<code>/index.md, locales/<code>/<slug>/index.md), to site URLs.
// Plain JS, so tests/links.test.mjs can exercise it with node --test.
// Slugs may be any characters except "/" (translated, native-script slugs).

/**
 * @param {string} href the link as written in the Markdown
 * @param {string} sourcePath the page's source path in the repository, e.g. "locales/en-us/chat/index.md"
 * @param {Record<string, Set<string>>} slugs each locale's topic slugs
 * @param {string} sourceUrl base URL of the repository's files, for links to files the site does not publish
 * @param {Set<string>} [assets] repository-root files the site serves at "/<name>" (e.g. README.png)
 * @returns {string} a site URL (or a repository URL); absolute links and in-page anchors unchanged
 */
export function resolveLink(href, sourcePath, slugs, sourceUrl, assets = new Set()) {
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
	const last = parts.at(-1) ?? '';
	// "…/index.md" and "…/README.md" name their directory; "x.md" names the page "x".
	if (/^(index|README)\.md$/i.test(last)) parts.pop();
	else if (last.endsWith('.md')) parts[parts.length - 1] = last.slice(0, -3);

	const here = /^locales\/([^/]+)\//.exec(sourcePath)?.[1];
	if (parts[0] === 'locales' && parts[1] && slugs[parts[1]]) {
		if (parts.length === 2) return `/${parts[1]}/${hash}`;
		if (parts.length === 3 && slugs[parts[1]].has(parts[2])) return `/${parts[1]}/${parts[2]}/${hash}`;
	}
	if (parts.length === 1 && assets.has(parts[0])) return `/${parts[0]}`;
	// The repository root (README.md) is the current locale's home page.
	if (parts.length === 0 && here) return `/${here}/${hash}`;
	// The pre-locales layout: doc/<slug>/ is a topic in the current locale.
	if (here && parts.length === 2 && parts[0] === 'doc' && slugs[here]?.has(parts[1])) return `/${here}/${parts[1]}/${hash}`;
	// Anything else (a file the site does not publish): the repository copy.
	return `${sourceUrl}/${encodeURI(path.replace(/^\//, ''))}${hash}`;
}
