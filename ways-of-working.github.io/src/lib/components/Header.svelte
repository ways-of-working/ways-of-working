<script lang="ts">
	// The site header: brand, primary nav, and Lily's PickerBar, which composes
	// the link, search, theme, locale, text-size, and share pickers into one row.
	// Each picker persists its own slug to localStorage (keys in #lib/site.js);
	// app.html applies the stored theme and text size before first paint.
	// Every label comes from ui(locale), the locale of the page being viewed.
	import { ContainerWithFixedWidth, Header } from '@lilydesignsystem/svelte-headless';
	import PickerBar, { DEFAULT_SIZES } from '@lilydesignsystem/svelte-picker-bar';
	import { themeName } from '@lilydesignsystem/svelte-theme-picker';
	import type { ShareTarget } from '@lilydesignsystem/svelte-share-picker';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { DEFAULT_TEXT_SIZE, DEFAULT_THEME, REPOSITORY, STORAGE } from '#lib/site.js';
	import { DEFAULT_LOCALE, LOCALES, isLocale, localeLabel, pathForLocale, TREE } from '#lib/locales.js';
	import { ui } from '#lib/i18n.js';
	import { THEMES } from '#lib/data/themes.js';

	const code = $derived(page.params.locale && isLocale(page.params.locale) ? page.params.locale : DEFAULT_LOCALE);
	const t = $derived(ui(code));
	const brand = $derived((page.data as { home?: { title?: string } })?.home?.title ?? 'Ways Of Working');
	const glossary = $derived(TREE[code]?.pages.some((p) => p.slug === 'glossary') ? `/${code}/glossary/` : null);
	const path = $derived.by(() => {
		try {
			return decodeURIComponent(page.url.pathname);
		} catch {
			return page.url.pathname;
		}
	});

	const shareTargets: ShareTarget[] = $derived([
		{
			id: 'email',
			label: t.shareEmail,
			href: (url, title) => `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
			newTab: false
		},
		{ id: 'linkedin', label: t.shareLinkedin, href: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
		{
			id: 'reddit',
			label: t.shareReddit,
			href: (url, title) => `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`
		},
		{ id: 'bluesky', label: t.shareBluesky, href: (url, title) => `https://bsky.app/intent/compose?text=${encodeURIComponent(`${title} ${url}`)}` },
		{
			id: 'mastodon',
			label: t.shareMastodon,
			href: (url, title) => `https://mastodonshare.com/?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
		}
	]);

	const links = $derived([
		{ label: t.navHome, href: `/${code}/`, current: path === `/${code}/` },
		{ label: t.navArticles, href: `/${code}/#articles` },
		...(glossary ? [{ label: t.navGlossary, href: glossary, current: path === glossary }] : []),
		{ label: 'GitHub', href: REPOSITORY, newTab: true }
	]);

	const LOCALE_LABELS = Object.fromEntries(LOCALES.map((l) => [l, localeLabel(l)]));

	// The picker calls onChange once when it initialises (restoring the stored
	// choice) and on every selection. A choice of another locale than the
	// page's goes to the same page in that locale (by peer id).
	function onLocaleChange(value: string) {
		if (value !== code && isLocale(value)) goto(pathForLocale(page.url.pathname, value));
	}

	let activeTheme = $state(DEFAULT_THEME);
</script>

<Header label={t.pickerLinks}>
	<ContainerWithFixedWidth maxWidth="64rem">
		<div class="site-header-bar">
			<a class="brand" href="/{code}/">
				<img class="brand-icon" src="/favicon.svg" alt="" width="28" height="28" />
				<strong>{brand}</strong>
			</a>
			<nav class="site-nav" aria-label={t.navMain}>
				<a href="/{code}/#articles">{t.navArticles}</a>
				{#if glossary}<a href={glossary} aria-current={path === glossary ? 'page' : undefined}>{t.navGlossary}</a>{/if}
				<a href={REPOSITORY}>GitHub</a>
			</nav>
			<div class="site-header-controls">
				<PickerBar
					labels={{
						link: t.pickerLinks,
						search: t.pickerSearch,
						searchInput: t.pickerSearchInput,
						searchSubmit: t.pickerSearchSubmit,
						theme: t.pickerTheme,
						locale: t.pickerLanguage,
						textSize: t.pickerTextSize,
						share: t.pickerShare
					}}
					{links}
					linkProps={{ navigate: (href: string) => goto(href) }}
					searchProps={{ action: `/${code}/`, navigate: (href: string) => goto(href) }}
					themesUrl="/themes/"
					themes={THEMES}
					themeProps={{
						storageKey: STORAGE.theme,
						defaultValue: DEFAULT_THEME,
						name: 'theme',
						// Keep THEMES order (UK & US national themes last); the picker would otherwise re-sort by name.
						sortThemes: false,
						onChange: (theme: string) => (activeTheme = theme)
					}}
					locales={LOCALES}
					localeProps={{
						storageKey: STORAGE.locale,
						defaultValue: DEFAULT_LOCALE,
						name: 'locale',
						value: code,
						onChange: onLocaleChange,
						localeLabels: LOCALE_LABELS
					}}
					sizes={DEFAULT_SIZES}
					textSizeProps={{ storageKey: STORAGE.textSize, defaultValue: DEFAULT_TEXT_SIZE, name: 'text-size' }}
					{shareTargets}
					shareProps={{ title: brand, copyLabel: t.shareCopyLink, copiedLabel: t.shareCopied, copyFailedLabel: t.shareCopyFailed }}
				/>
			</div>
		</div>
	</ContainerWithFixedWidth>
</Header>
<p class="theme-picker-status visually-hidden" aria-live="polite">
	{t.pickerTheme}: {themeName(activeTheme)}
</p>
