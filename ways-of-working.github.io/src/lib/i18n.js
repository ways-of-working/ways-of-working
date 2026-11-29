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

/** @type {Partial<Strings>} */
const ZH_CN = {
	tagline: '人们如何工作，尤其是在团队中如何协作：原则、价值观、基本规则、工作协议，以及 100 多条团队协作建议。',
	translations: '翻译：',
	navHome: '首页',
	navArticles: '文章',
	navGlossary: '术语表',
	navMain: '主导航',
	browseArticles: '浏览全部 {count} 篇文章',
	articlesHeading: '全部文章',
	backToArticles: '全部文章',
	editOnGitHub: '在 GitHub 上编辑此页',
	skipToContent: '跳到正文',
	pickerLinks: '页面',
	pickerSearch: '搜索',
	pickerSearchInput: '搜索词',
	pickerSearchSubmit: '搜索',
	pickerTheme: '主题',
	pickerLanguage: '语言',
	pickerTextSize: '文字大小',
	pickerShare: '分享',
	shareCopyLink: '复制链接',
	shareCopied: '链接已复制',
	shareCopyFailed: '无法复制链接',
	shareEmail: '通过电子邮件发送链接',
	shareLinkedin: '分享到领英（LinkedIn）',
	shareReddit: '分享到 Reddit',
	shareBluesky: '分享到 Bluesky',
	shareMastodon: '分享到 Mastodon',
	searchTitle: '搜索：{query}',
	searchLoading: '正在搜索…',
	searchUnavailable: '搜索功能暂时不可用。',
	searchResults: '{query} 的搜索结果共 {count} 条',
	searchResult: '{query} 的搜索结果共 1 条',
	searchNone: '请尝试更少或不同的词语，或浏览全部文章。',
	footerAbout: '人们如何工作，尤其是在团队中如何协作',
	footerNote: '欢迎提出建议和更正：请提交议题（issue）或拉取请求（pull request）。',
	notFoundTitle: '找不到页面',
	notFoundText: '该页面不存在。它可能已被移动，或者链接输入有误。',
	chooseLanguage: '选择语言'
};

/** @type {Record<string, Partial<Strings>>} */
const STRINGS = { 'en-us': EN_US, 'cy-gb': CY_GB, 'zh-cn': ZH_CN, 'zh-001': ZH_CN };

/** @param {string} code @returns {Strings} */
export function ui(code) {
	return { ...EN_US, ...(STRINGS[code] ?? {}) };
}

/** Fill "{name}" placeholders. @param {string} s @param {Record<string, string | number>} values */
export function fill(s, values) {
	return s.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
