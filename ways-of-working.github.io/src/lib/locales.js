// The site's locales, from src/lib/locale-pages.json (written by
// scripts/sync-content.mjs from ../locales/). Plain JS: also used by scripts/.
import tree from './locale-pages.json' with { type: 'json' };

/** @type {Record<string, {peer: string, pages: {slug: string, peer: string}[]}>} */
export const TREE = tree;
export const DEFAULT_LOCALE = 'en-us';
/** Locale codes (lowercase, e.g. "en-us", "en-gb-oxendict"), sorted. */
export const LOCALES = Object.keys(TREE).sort();

/** BCP 47 tag for a locale code: "en-us" -> "en-US", "zh-001" -> "zh-001". @param {string} code */
export function toTag(code) {
	return code
		.split('-')
		.map((p, i) => (i === 0 ? p : /^[a-z]{2}$/.test(p) ? p.toUpperCase() : p))
		.join('-');
}

const RTL = new Set(['ar', 'fa', 'he', 'ur']);
/** @param {string} code */
export const isRtl = (code) => RTL.has(code.split('-')[0]);

/** @param {string} code */
export const isLocale = (code) => Object.hasOwn(TREE, code);

/**
 * The locale's name in its own language: "English - United States"; a -001
 * (world) locale drops the region: "English". @param {string} code
 */
export function localeLabel(code) {
	const tag = toTag(code);
	try {
		const name = new Intl.DisplayNames([tag], { type: 'language', languageDisplay: 'standard' }).of(tag) ?? code;
		const label = code.endsWith('-001') ? name.replace(/\s*[(（][^)）]*[)）]\s*$/, '') : name.replace(/\s*[(（]([^)）]*)[)）]\s*$/, ' - $1');
		return label.replace(/(^| - )(\S)/g, (_, sep, c) => sep + c.toLocaleUpperCase(tag));
	} catch {
		return code;
	}
}

/**
 * The same page in another locale, matched by peer id; the locale's home page
 * when it has no peer of this page. @param {string} pathname @param {string} target
 */
export function pathForLocale(pathname, target) {
	/** @type {string[]} */
	let parts;
	try {
		parts = decodeURIComponent(pathname).split('/').filter(Boolean);
	} catch {
		parts = [];
	}
	const [code, slug] = parts;
	if (!isLocale(target)) return '/';
	if (!code || !isLocale(code) || !slug) return `/${target}/`;
	const peer = TREE[code].pages.find((p) => p.slug === slug)?.peer;
	const match = peer && TREE[target].pages.find((p) => p.peer === peer);
	return match ? `/${target}/${match.slug}/` : `/${target}/`;
}

/**
 * A locale's page for a topic named by its default-locale slug (e.g. "glossary"),
 * matched by peer id since slugs differ between locales; null when the locale
 * has no such page. @param {string} code @param {string} slug
 */
export function topicPath(code, slug) {
	const peer = TREE[DEFAULT_LOCALE]?.pages.find((p) => p.slug === slug)?.peer;
	const match = peer && TREE[code]?.pages.find((p) => p.peer === peer);
	return match ? `/${code}/${match.slug}/` : null;
}

/**
 * The best locale for a list of browser languages (navigator.languages):
 * an exact match, then the same language, else the default.
 * @param {readonly string[]} languages
 */
export function routeForLanguages(languages) {
	for (const lang of languages) {
		const code = lang.toLowerCase();
		if (isLocale(code)) return code;
	}
	for (const lang of languages) {
		const base = lang.toLowerCase().split('-')[0];
		const world = `${base}-001`;
		if (isLocale(world)) return world;
		const any = LOCALES.find((c) => c.split('-')[0] === base);
		if (any) return any;
	}
	return DEFAULT_LOCALE;
}
