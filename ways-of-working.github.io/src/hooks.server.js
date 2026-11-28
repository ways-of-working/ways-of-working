import { isLocale, toTag, isRtl, DEFAULT_LOCALE } from '#lib/locales.js';

// Set <html lang dir> from the locale in the path (/en-us/…); the default
// locale's language elsewhere.
/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	const first = event.url.pathname.split('/')[1] ?? '';
	let code = DEFAULT_LOCALE;
	try {
		if (isLocale(decodeURIComponent(first))) code = decodeURIComponent(first);
	} catch {
		// keep the default
	}
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', toTag(code)).replace('%dir%', isRtl(code) ? 'rtl' : 'ltr')
	});
}
