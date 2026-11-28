// UI strings per locale. Add an entry per locale; missing keys fall back to en-us.
/** @typedef {typeof EN_US} Strings */
const EN_US = {
	tagline: 'How people work, especially together in teams: principles, values, ground rules, working agreements, and 100+ tips for teamwork.',
	translations: 'Translations: ',
	navHome: 'Home',
	navArticles: 'Articles',
	navGlossary: 'Glossary',
	navMain: 'Main',
	browseArticles: 'Browse all {count} articles',
	articlesHeading: 'All articles',
	backToArticles: 'All articles',
	editOnGitHub: 'Edit this page on GitHub',
	skipToContent: 'Skip to content',
	pickerLinks: 'Pages',
	pickerSearch: 'Search',
	pickerSearchInput: 'Search terms',
	pickerSearchSubmit: 'Search',
	pickerTheme: 'Theme',
	pickerLanguage: 'Language',
	pickerTextSize: 'Text size',
	pickerShare: 'Share',
	shareCopyLink: 'Copy link',
	shareCopied: 'Link copied',
	shareCopyFailed: 'Could not copy the link',
	shareEmail: 'Email link',
	shareLinkedin: 'Share on LinkedIn',
	shareReddit: 'Share on Reddit',
	shareBluesky: 'Share on Bluesky',
	shareMastodon: 'Share on Mastodon',
	searchTitle: 'Search: {query}',
	searchLoading: 'Searching…',
	searchUnavailable: 'Search is unavailable right now.',
	searchResults: '{count} results for {query}',
	searchResult: '1 result for {query}',
	searchNone: 'Try fewer or different words, or browse all articles.',
	footerAbout: 'how people work, especially together in teams',
	footerNote: 'Suggestions and corrections are welcome: open an issue or a pull request.',
	notFoundTitle: 'Page not found',
	notFoundText: "That page doesn't exist. It may have moved, or the link was mistyped.",
	chooseLanguage: 'Choose a language'
};

/** @type {Record<string, Partial<Strings>>} */
const STRINGS = { 'en-us': EN_US };

/** @param {string} code @returns {Strings} */
export function ui(code) {
	return { ...EN_US, ...(STRINGS[code] ?? {}) };
}

/** Fill "{name}" placeholders. @param {string} s @param {Record<string, string | number>} values */
export function fill(s, values) {
	return s.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
