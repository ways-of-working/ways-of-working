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

/** @type {Partial<Strings>} */
const CY_GB = {
	tagline: "Sut mae pobl yn gweithio, yn enwedig gyda'i gilydd mewn timau: egwyddorion, gwerthoedd, rheolau sylfaenol, cytundebau gweithio, a dros 100 o awgrymiadau ar gyfer gwaith tîm.",
	translations: 'Cyfieithiadau: ',
	navHome: 'Hafan',
	navArticles: 'Erthyglau',
	navGlossary: 'Geirfa',
	navMain: 'Prif',
	browseArticles: "Pori'r {count} erthygl",
	articlesHeading: 'Pob erthygl',
	backToArticles: 'Pob erthygl',
	editOnGitHub: "Golygu'r dudalen hon ar GitHub",
	skipToContent: "Neidio i'r cynnwys",
	pickerLinks: 'Tudalennau',
	pickerSearch: 'Chwilio',
	pickerSearchInput: 'Termau chwilio',
	pickerSearchSubmit: 'Chwilio',
	pickerTheme: 'Thema',
	pickerLanguage: 'Iaith',
	pickerTextSize: 'Maint testun',
	pickerShare: 'Rhannu',
	shareCopyLink: "Copïo'r ddolen",
	shareCopied: "Dolen wedi'i chopïo",
	shareCopyFailed: "Methu copïo'r ddolen",
	shareEmail: "E-bostio'r ddolen",
	shareLinkedin: 'Rhannu ar LinkedIn',
	shareReddit: 'Rhannu ar Reddit',
	shareBluesky: 'Rhannu ar Bluesky',
	shareMastodon: 'Rhannu ar Mastodon',
	searchTitle: 'Chwilio: {query}',
	searchLoading: 'Yn chwilio…',
	searchUnavailable: "Nid yw chwilio ar gael ar hyn o bryd.",
	searchResults: '{count} canlyniad ar gyfer {query}',
	searchResult: '1 canlyniad ar gyfer {query}',
	searchNone: "Rhowch gynnig ar lai o eiriau neu eiriau gwahanol, neu porwch bob erthygl.",
	footerAbout: "sut mae pobl yn gweithio, yn enwedig gyda'i gilydd mewn timau",
	footerNote: 'Croesewir awgrymiadau a chywiriadau: agorwch broblem (issue) neu gais tynnu (pull request).',
	notFoundTitle: "Heb ddod o hyd i'r dudalen",
	notFoundText: "Nid yw'r dudalen honno'n bodoli. Efallai ei bod wedi symud, neu fod y ddolen wedi'i theipio'n anghywir.",
	chooseLanguage: 'Dewiswch iaith'
};

/** @type {Record<string, Partial<Strings>>} */
const STRINGS = { 'en-us': EN_US, 'cy-gb': CY_GB };

/** @param {string} code @returns {Strings} */
export function ui(code) {
	return { ...EN_US, ...(STRINGS[code] ?? {}) };
}

/** Fill "{name}" placeholders. @param {string} s @param {Record<string, string | number>} values */
export function fill(s, values) {
	return s.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
