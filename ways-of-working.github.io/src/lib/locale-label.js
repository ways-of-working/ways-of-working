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
const LANGUAGE_NAMES = { id: 'Bahasa Indonesia' };

/**
 * The locale's name in its own language: "English - United States"; a -001
 * (world) locale drops the region: "English". @param {string} code
 */
export function computeLocaleLabel(code) {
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
