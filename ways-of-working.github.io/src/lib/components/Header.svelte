<script lang="ts">
	// The site header: brand, primary nav, and Lily's PickerBar, which composes
	// the link, search, theme, locale, text-size, and share pickers into one row.
	// Each picker persists its own slug to localStorage (keys in #lib/site.js);
	// app.html applies the stored theme and text size before first paint.
	import { ContainerWithFixedWidth, Header } from '@lilydesignsystem/svelte-headless';
	import PickerBar, { DEFAULT_SIZES } from '@lilydesignsystem/svelte-picker-bar';
	import { themeName } from '@lilydesignsystem/svelte-theme-picker';
	import type { ShareTarget } from '@lilydesignsystem/svelte-share-picker';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { DEFAULT_TEXT_SIZE, DEFAULT_THEME, LOCALE, REPOSITORY, SITE_TITLE, STORAGE } from '#lib/site.js';
	import { THEMES } from '#lib/data/themes.js';

	const shareTargets: ShareTarget[] = [
		{
			id: 'email',
			label: 'Email link',
			href: (url, title) => `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
			newTab: false
		},
		{
			id: 'linkedin',
			label: 'Share on LinkedIn',
			href: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
		},
		{
			id: 'reddit',
			label: 'Share on Reddit',
			href: (url, title) => `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`
		},
		{
			id: 'bluesky',
			label: 'Share on Bluesky',
			href: (url, title) => `https://bsky.app/intent/compose?text=${encodeURIComponent(`${title} ${url}`)}`
		},
		{
			id: 'mastodon',
			label: 'Share on Mastodon',
			href: (url, title) => `https://mastodonshare.com/?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
		}
	];

	const path = $derived(page.url.pathname);
	const links = $derived([
		{ label: 'Home', href: '/', current: path === '/' },
		{ label: 'Articles', href: '/doc/', current: path === '/doc/' },
		{ label: 'Glossary', href: '/doc/glossary/', current: path === '/doc/glossary/' },
		{ label: 'GitHub', href: REPOSITORY, newTab: true }
	]);

	// The closed theme control is one glyph, so nothing else on the page states
	// the active theme: this feeds the visually hidden status line below.
	let activeTheme = $state(DEFAULT_THEME);
</script>

<Header label="Site">
	<ContainerWithFixedWidth maxWidth="64rem">
		<div class="site-header-bar">
			<a class="brand" href="/">
				<img class="brand-icon" src="/favicon.svg" alt="" width="28" height="28" />
				<strong>{SITE_TITLE}</strong>
			</a>
			<nav class="site-nav" aria-label="Main">
				<a href="/doc/" aria-current={path.startsWith('/doc/') && path !== '/doc/glossary/' ? 'page' : undefined}>Articles</a>
				<a href="/doc/glossary/" aria-current={path === '/doc/glossary/' ? 'page' : undefined}>Glossary</a>
				<a href={REPOSITORY}>GitHub</a>
			</nav>
			<div class="site-header-controls">
				<PickerBar
					labels={{
						link: 'Pages',
						search: 'Search',
						searchInput: 'Search terms',
						searchSubmit: 'Search',
						theme: 'Theme',
						locale: 'Language',
						textSize: 'Text size',
						share: 'Share'
					}}
					{links}
					linkProps={{ navigate: (href: string) => goto(href) }}
					searchProps={{ action: '/search/', navigate: (href: string) => goto(href) }}
					themesUrl="/themes/"
					themes={THEMES}
					themeProps={{
						// Keep THEMES order (UK & US national themes last); the picker would otherwise re-sort by name.
						sortThemes: false,
						storageKey: STORAGE.theme,
						defaultValue: DEFAULT_THEME,
						name: 'theme',
						onChange: (theme: string) => (activeTheme = theme)
					}}
					locales={[LOCALE]}
					localeProps={{
						storageKey: STORAGE.locale,
						defaultValue: LOCALE,
						name: 'locale',
						localeLabels: { [LOCALE]: 'English' }
					}}
					sizes={DEFAULT_SIZES}
					textSizeProps={{
						storageKey: STORAGE.textSize,
						defaultValue: DEFAULT_TEXT_SIZE,
						name: 'text-size'
					}}
					{shareTargets}
					shareProps={{
						title: SITE_TITLE,
						copyLabel: 'Copy link',
						copiedLabel: 'Link copied',
						copyFailedLabel: 'Could not copy the link'
					}}
				/>
			</div>
		</div>
	</ContainerWithFixedWidth>
</Header>
<p class="theme-picker-status visually-hidden" aria-live="polite">
	Theme: {themeName(activeTheme)}
</p>
