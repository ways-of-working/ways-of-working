<script>
	import { SITE_TITLE, SITE_URL, SOURCE_URL } from '#lib/site.js';

	let { data } = $props();
	const doc = $derived(data.doc);
</script>

<svelte:head>
	<title>{doc.title} · {SITE_TITLE}</title>
	{#if doc.description}<meta name="description" content={doc.description} />{/if}
	<link rel="canonical" href="{SITE_URL}/doc/{doc.slug}/" />
</svelte:head>

<a class="back-link" href="/doc/">&larr; All articles</a>
<article class="prose">
	<h1>{doc.title}</h1>
	{@html doc.html}
</article>
<p class="edit-link"><a href="{SOURCE_URL}/{doc.source}">Edit this page on GitHub</a></p>
