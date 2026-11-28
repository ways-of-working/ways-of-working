<script>
	import { page } from '$app/state';
	import { SITE_TITLE } from '#lib/site.js';
	import { queryFromSearch } from '#lib/search.js';
	import SearchResults from '#lib/components/SearchResults.svelte';

	// The search picker navigates to /search/?<query>. location.search exists
	// only in the browser, so the prerendered page shows the empty state.
	let query = $state('');
	$effect(() => {
		query = queryFromSearch(page.url.search);
	});
</script>

<svelte:head>
	<title>{query ? `${query} · Search` : 'Search'} · {SITE_TITLE}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="intro">
	<h1>{query ? `Search: ${query}` : 'Search'}</h1>
	{#if !query}
		<p>Use the search button in the header, or browse the <a href="/doc/">list of articles</a>.</p>
	{/if}
</div>
<SearchResults {query} />
