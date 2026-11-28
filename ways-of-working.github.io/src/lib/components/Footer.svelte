<script lang="ts">
	import { ContainerWithFixedWidth } from '@lilydesignsystem/svelte-headless';
	import { page } from '$app/state';
	import { REPOSITORY } from '#lib/site.js';
	import { DEFAULT_LOCALE, isLocale } from '#lib/locales.js';
	import { ui } from '#lib/i18n.js';

	const t = $derived(ui(page.params.locale && isLocale(page.params.locale) ? page.params.locale : DEFAULT_LOCALE));
</script>

<footer class="site-footer">
	<ContainerWithFixedWidth maxWidth="64rem">
		<p>
			<a href={REPOSITORY}>Ways Of Working</a> — {t.footerAbout} ·
			<a href="https://joelparkerhenderson.com">Joel Parker Henderson</a>
		</p>
		<p class="site-footer-notice"><a href="{REPOSITORY}/issues">{t.footerNote}</a></p>
	</ContainerWithFixedWidth>
</footer>
