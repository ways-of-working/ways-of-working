// Sitemaps and hreflang alternates, from a locale tree shaped like
// src/lib/locale-pages.json. Plain JS with no import of that JSON, so that
// scripts/sync-content.mjs can use it while it is writing the JSON.
import { toTag } from './locale-label.js';

export const DEFAULT_LOCALE = 'en-us';
/** sitemaps.org limits for one sitemap file. */
export const MAX_URLS = 50000;
export const MAX_BYTES = 50 * 1024 * 1024;

/** @typedef {Record<string, {pages: {slug: string, peer: string}[]}>} Tree */

/**
 * Every locale's version of a page (the locale's home page when slug is
 * empty), matched by peer id, then x-default: the default locale's version.
 * @param {Tree} tree @param {string} code @param {string} [slug]
 * @returns {{hreflang: string, path: string}[]}
 */
export function alternates(tree, code, slug) {
	const peer = slug ? tree[code]?.pages.find((p) => p.slug === slug)?.peer : null;
	if (slug && !peer) return [];
	/** @type {{hreflang: string, path: string}[]} */
	const out = [];
	for (const other of Object.keys(tree).sort()) {
		if (!slug) out.push({ hreflang: toTag(other), path: `/${other}/` });
		else {
			const match = tree[other].pages.find((p) => p.peer === peer);
			if (match) out.push({ hreflang: toTag(other), path: `/${other}/${match.slug}/` });
		}
	}
	const fallback = out.find((a) => a.hreflang === toTag(DEFAULT_LOCALE));
	if (fallback) out.push({ hreflang: 'x-default', path: fallback.path });
	return out;
}

/** @param {string} s */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @param {string} site @param {string} p */
const loc = (site, p) => esc(site + encodeURI(p));

/**
 * One locale's sitemap: its home page and topics, each with hreflang links to
 * every locale's version. @param {Tree} tree @param {string} code @param {string} site
 */
export function localeSitemap(tree, code, site) {
	const slugs = ['', ...tree[code].pages.map((p) => p.slug).sort()];
	if (slugs.length > MAX_URLS) throw new Error(`sitemap: ${code} has ${slugs.length} URLs, over ${MAX_URLS}`);
	const lines = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
	];
	for (const slug of slugs) {
		lines.push('  <url>', `    <loc>${loc(site, slug ? `/${code}/${slug}/` : `/${code}/`)}</loc>`);
		for (const a of alternates(tree, code, slug))
			lines.push(`    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${loc(site, a.path)}"/>`);
		lines.push('  </url>');
	}
	lines.push('</urlset>', '');
	const xml = lines.join('\n');
	const bytes = new TextEncoder().encode(xml).length;
	if (bytes > MAX_BYTES) throw new Error(`sitemap: ${code} is ${bytes} bytes, over ${MAX_BYTES}`);
	return xml;
}

/** The sitemap index: one sitemap per locale, at /<code>/sitemap.xml. @param {Tree} tree @param {string} site */
export function sitemapIndex(tree, site) {
	const codes = Object.keys(tree).sort();
	if (codes.length > MAX_URLS) throw new Error('sitemap: too many locales for one index');
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...codes.map((c) => `  <sitemap><loc>${loc(site, `/${c}/sitemap.xml`)}</loc></sitemap>`),
		'</sitemapindex>',
		''
	].join('\n');
}
