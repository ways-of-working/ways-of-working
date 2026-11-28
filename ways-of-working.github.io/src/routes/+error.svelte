<script>
	import { page } from '$app/state';
	import { DEFAULT_LOCALE, isLocale } from '#lib/locales.js';
	import { ui } from '#lib/i18n.js';

	const first = page.url.pathname.split('/')[1] ?? '';
	const code = isLocale(first) ? first : DEFAULT_LOCALE;
	const t = ui(code);
</script>

<svelte:head>
	<title>{page.status} · Ways Of Working</title>
</svelte:head>

<div class="intro">
	<h1>{t.notFoundTitle}</h1>
	<p>{t.notFoundText} ({page.status})</p>
	<p><a href="/{code}/">{t.navHome}</a> · <a href="/{code}/#articles">{t.articlesHeading}</a></p>
</div>
