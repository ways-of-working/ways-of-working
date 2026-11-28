<script>
	import { page } from '$app/state';
	import { SITE_URL } from '#lib/site.js';
	import { DEFAULT_LOCALE, LOCALES, isRtl, localeLabel, toTag, topicPath } from '#lib/locales.js';
	import { fill, ui } from '#lib/i18n.js';
	import { queryFromSearch } from '#lib/search.js';
	import SearchResults from '#lib/components/SearchResults.svelte';

	let { data } = $props();
	const code = $derived(data.code);
	const t = $derived(ui(code));
	const glossary = $derived(topicPath(code, 'glossary'));
	// "Translations:" lists one locale per language (its world -001 locale when
	// there is one, else the default, else the first), sorted by label; only when there is a choice.
	const translations = [...new Set(LOCALES.map((c) => c.split('-')[0]))]
		.map((lang) => {
			const all = LOCALES.filter((c) => c.split('-')[0] === lang);
			return all.find((c) => c.endsWith('-001')) ?? all.find((c) => c === DEFAULT_LOCALE) ?? all[0];
		})
		.sort((a, b) => localeLabel(a).localeCompare(localeLabel(b)));

	// /<code>/?<query> is this locale's search. location.search exists only in
	// the browser, so the prerendered page is the home page.
	let query = $state('');
	$effect(() => {
		query = queryFromSearch(page.url.search);
	});
</script>

<svelte:head>
	<title>{query ? `${fill(t.searchTitle, { query })} · ${data.home.title}` : data.home.title}</title>
	<meta name="description" content={data.home.description} />
	<link rel="canonical" href="{SITE_URL}/{code}/" />
	{#if query}<meta name="robots" content="noindex" />{/if}
	{#each LOCALES as other (other)}<link rel="alternate" hreflang={toTag(other)} href="{SITE_URL}/{other}/" />{/each}
</svelte:head>

<div lang={toTag(code)} dir={isRtl(code) ? 'rtl' : 'ltr'}>
	{#if query}
		<div class="intro"><h1>{fill(t.searchTitle, { query })}</h1></div>
		<SearchResults {query} {code} />
	{:else}
		<div class="intro">
			<h1>{data.home.title}</h1>
			<p class="hero-subheadline">{t.tagline}</p>
			<p>{data.home.description}</p>
			{#if translations.length > 1}
				<p class="hero-translations">
					{t.translations}{#each translations as other, i (other)}{i ? ', ' : ''}<a
							href="/{other}/"
							lang={toTag(other)}
							aria-current={other === code ? 'page' : undefined}>{localeLabel(other)}</a
						>{/each}
				</p>
			{/if}
			<p class="button-row">
				<a class="button" href="#articles">{fill(t.browseArticles, { count: data.docs.length })}</a>
				{#if glossary}<a class="button secondary" href={glossary}>{t.navGlossary}</a>{/if}
			</p>
		</div>
		<div class="prose">
			{@html data.home.html}
		</div>
		<section aria-labelledby="articles">
			<h2 id="articles">{t.articlesHeading}</h2>
			<ul class="link-list">
				{#each data.docs as doc (doc.slug)}
					<li class="link-list-item">
						<a class="link-list-title" href="/{code}/{doc.slug}/">{doc.title}</a>
						{#if doc.description}<p class="link-list-description">{doc.description}</p>{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</div>

<style>
	.hero-subheadline {
		font-weight: 600;
	}
	.hero-translations {
		font-size: 0.95rem;
	}
	.hero-translations a[aria-current='page'] {
		font-weight: 700;
		text-decoration: none;
	}
	#articles {
		margin-top: 3rem;
	}
</style>
