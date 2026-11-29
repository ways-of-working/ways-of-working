<script>
	import { SITE_URL, SOURCE_URL } from '#lib/site.js';
	import { TREE, isRtl, toTag } from '#lib/locales.js';
	import { alternates } from '#lib/sitemap.js';
	import { ui } from '#lib/i18n.js';

	let { data } = $props();
	const doc = $derived(data.doc);
	const code = $derived(data.code);
	const t = $derived(ui(code));
</script>

<svelte:head>
	<title>{doc.title} · {data.home.title}</title>
	{#if doc.description}<meta name="description" content={doc.description} />{/if}
	<link rel="canonical" href="{SITE_URL}/{code}/{doc.slug}/" />
	{#each alternates(TREE, code, doc.slug) as a (a.hreflang)}<link rel="alternate" hreflang={a.hreflang} href="{SITE_URL}{encodeURI(a.path)}" />{/each}
</svelte:head>

<a class="back-link" href="/{code}/#articles">&larr; {t.backToArticles}</a>
<article class="prose" lang={toTag(code)} dir={isRtl(code) ? 'rtl' : 'ltr'}>
	<h1>{doc.title}</h1>
	{@html doc.html}
</article>
<p class="edit-link"><a href="{SOURCE_URL}/{doc.source}">{t.editOnGitHub}</a></p>
