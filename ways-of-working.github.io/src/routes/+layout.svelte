<script>
	import '../lib/styles/theme.css';
	import { page } from '$app/state';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { DEFAULT_LOCALE, isLocale } from '#lib/locales.js';
	import { ui } from '#lib/i18n.js';

	let { children } = $props();
	const t = $derived(ui(page.params.locale && isLocale(page.params.locale) ? page.params.locale : DEFAULT_LOCALE));
</script>

<a class="skip-link" href="#main">{t.skipToContent}</a>
<Header />
<main id="main" tabindex="-1">
	{@render children?.()}
</main>
<Footer />
