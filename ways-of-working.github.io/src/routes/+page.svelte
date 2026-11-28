<script>
	import { onMount } from 'svelte';
	import { DEFAULT_LOCALE, LOCALES, localeLabel, routeForLanguages, toTag } from '#lib/locales.js';
	import { ui } from '#lib/i18n.js';

	// The language router: goes to the locale that best matches the browser's
	// languages (a search query, /?<query>, comes along). Without JavaScript,
	// the list of locales below is the page.
	onMount(() => {
		const code = routeForLanguages(navigator.languages ?? [navigator.language]);
		location.replace(`/${code}/${location.search}`);
	});
	const t = ui(DEFAULT_LOCALE);
</script>

<svelte:head>
	<title>Ways Of Working</title>
	<link rel="canonical" href="https://ways-of-working.github.io/{DEFAULT_LOCALE}/" />
	<noscript><meta http-equiv="refresh" content="0; url=/{DEFAULT_LOCALE}/" /></noscript>
</svelte:head>

<div class="intro">
	<h1>Ways Of Working</h1>
	<p>{t.chooseLanguage}:</p>
	<ul>
		{#each LOCALES as code (code)}
			<li><a href="/{code}/" lang={toTag(code)}>{localeLabel(code)}</a></li>
		{/each}
	</ul>
</div>
