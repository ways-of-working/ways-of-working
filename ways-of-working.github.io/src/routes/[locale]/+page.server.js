import { error } from '@sveltejs/kit';
import { LOCALES, isLocale } from '#lib/locales.js';
import { docsOf, loadHome } from '#lib/server/content.js';

export const entries = () => LOCALES.map((locale) => ({ locale }));

export function load({ params }) {
	const home = isLocale(params.locale) ? loadHome(params.locale) : null;
	if (!home) error(404, 'Page not found');
	return { code: params.locale, home, docs: docsOf(params.locale) };
}
