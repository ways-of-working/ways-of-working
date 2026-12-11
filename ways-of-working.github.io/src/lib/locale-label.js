// Locale tags and names, with no dependency on locale-pages.json, so that
// scripts/sync-content.mjs can compute each locale's label at build time
// (browsers such as Chrome ship trimmed ICU data and may lack some endonyms).

/** BCP 47 tag for a locale code: "en-us" -> "en-US", "zh-001" -> "zh-001". @param {string} code */
export function toTag(code) {
	return code
		.split('-')
		.map((p, i) => (i === 0 ? p : /^[a-z]{2}$/.test(p) ? p.toUpperCase() : p))
		.join('-');
}

// Endonyms that Intl.DisplayNames renders differently from common usage.
/** @type {Record<string, string>} */
const LANGUAGE_NAMES = { id: 'Bahasa Indonesia', jv: 'Basa Jawa', ms: 'Bahasa Melayu' };

/**
 * The locale's name in its own language: "English - United States"; a -001
 * (world) locale drops the region: "English". @param {string} code
 */
export function computeLocaleLabel(code) {
	return relabel(baseLabel(code));
}

// Preferred wording for some region names in the picker.
/** @type {[RegExp, string][]} */
const RELABEL = [
	[/^Sco - (United Kingdom|Great Britain)/, 'Scots - Great Britain'],
	[/^English - (United Kingdom|Great Britain)( - |, )Ox(endict|ford English Dictionary spelling)$/, 'English - Great Britain - Oxford'],
	[/^Cymraeg - (Y Deyrnas Unedig|United Kingdom|Great Britain)/, 'Cymraeg - Prydain Fawr'],
	[/^Gàidhlig - (An Rìoghachd Aonaichte|United Kingdom|Great Britain)/, 'Gàidhlig - Breatainn Mhòr'],
	[/^Kernewek - (An Rywvaneth Unys|Rywvaneth Unys|United Kingdom|Great Britain)/, 'Kernewek - Breten Veur'],
	[/United Kingdom/g, 'Great Britain']
];
/** @param {string} label */
const relabel = (label) => RELABEL.reduce((s, [re, to]) => s.replace(re, to), label);

/** @param {string} code */
function baseLabel(code) {
	const tag = toTag(code);
	try {
		const name = new Intl.DisplayNames([tag], { type: 'language', languageDisplay: 'standard' }).of(tag) ?? code;
		const lang = code.split('-')[0];
		if (LANGUAGE_NAMES[lang]) {
			const region = code.split('-')[1];
			const regionName = region && !code.endsWith('-001') ? new Intl.DisplayNames([tag], { type: 'region' }).of(region.toUpperCase()) : '';
			return regionName ? `${LANGUAGE_NAMES[lang]} - ${regionName}` : LANGUAGE_NAMES[lang];
		}
		const label = code.endsWith('-001') ? name.replace(/\s*[(（][^)）]*[)）]\s*$/, '') : name.replace(/\s*[(（]([^)）]*)[)）]\s*$/, ' - $1');
		return label.replace(/(^| - )(\S)/g, (_, sep, c) => sep + c.toLocaleUpperCase(tag));
	} catch {
		return code;
	}
}
