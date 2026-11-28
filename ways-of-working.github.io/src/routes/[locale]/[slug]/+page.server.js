import { error } from '@sveltejs/kit';
import { LOCALES, isLocale } from '#lib/locales.js';
import { docsOf, loadDoc, loadHome } from '#lib/server/content.js';

export const entries = () => LOCALES.flatMap((locale) => docsOf(locale).map((d) => ({ locale, slug: d.slug })));

export function load({ params }) {
	const doc = isLocale(params.locale) ? loadDoc(params.locale, params.slug) : null;
	if (!doc) error(404, 'Page not found');
	return { code: params.locale, doc, home: { title: loadHome(params.locale)?.title } };
}
