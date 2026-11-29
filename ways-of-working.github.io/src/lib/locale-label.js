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

/**
 * The locale's name in its own language: "English - United States"; a -001
 * (world) locale drops the region: "English". @param {string} code
 */
export function computeLocaleLabel(code) {
	const tag = toTag(code);
	try {
		const name = new Intl.DisplayNames([tag], { type: 'language', languageDisplay: 'standard' }).of(tag) ?? code;
		const label = code.endsWith('-001') ? name.replace(/\s*[(（][^)）]*[)）]\s*$/, '') : name.replace(/\s*[(（]([^)）]*)[)）]\s*$/, ' - $1');
		return label.replace(/(^| - )(\S)/g, (_, sep, c) => sep + c.toLocaleUpperCase(tag));
	} catch {
		return code;
	}
}
