import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TREE, LOCALES, toTag } from '../src/lib/locales.js';
import { MAX_BYTES, MAX_URLS, alternates, localeSitemap, sitemapIndex } from '../src/lib/sitemap.js';

const SITE = 'https://example.test';

test('sitemap index lists every locale sitemap', () => {
	const xml = sitemapIndex(TREE, SITE);
	assert.match(xml, /<sitemapindex /);
	for (const code of LOCALES) assert.ok(xml.includes(`<loc>${SITE}/${code}/sitemap.xml</loc>`), code);
	assert.equal((xml.match(/<sitemap>/g) ?? []).length, LOCALES.length);
});

test('each locale sitemap holds only its own pages, within the limits', () => {
	for (const code of LOCALES) {
		const xml = localeSitemap(TREE, code, SITE);
		const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
		assert.equal(locs.length, 1 + TREE[code].pages.length, code);
		assert.ok(locs.every((l) => l.startsWith(`${SITE}/${code}/`)), code);
		assert.ok(locs.length <= MAX_URLS && new TextEncoder().encode(xml).length <= MAX_BYTES, code);
	}
});

test('hreflang alternates are complete and reciprocal', () => {
	for (const code of LOCALES) {
		const home = alternates(TREE, code);
		assert.equal(home.length, LOCALES.length + 1, code);
		assert.equal(home.at(-1)?.hreflang, 'x-default');
		for (const { slug, peer } of TREE[code].pages) {
			const alts = alternates(TREE, code, slug);
			const peers = LOCALES.filter((c) => TREE[c].pages.some((p) => p.peer === peer));
			assert.equal(alts.length - 1, peers.length, `${code}/${slug}`);
			assert.ok(alts.some((a) => a.hreflang === toTag(code) && a.path === `/${code}/${slug}/`), `${code}/${slug} lists itself`);
		}
	}
});
