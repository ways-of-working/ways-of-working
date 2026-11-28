<script lang="ts">
	import { search, type SearchRecord } from '#lib/search.js';
	import { fill, ui } from '#lib/i18n.js';

	// Results for `query` from this locale's index, static/search/<code>.json,
	// fetched in the browser. Only this locale's pages can match.
	let { query, code }: { query: string; code: string } = $props();

	const t = $derived(ui(code));
	let status = $state<'idle' | 'loading' | 'ready' | 'unavailable'>('idle');
	/** @type {Record<string, {records: SearchRecord[]}>} */
	const indexes: Record<string, { records: SearchRecord[] }> = {};
	let results = $state<ReturnType<typeof search>>([]);

	async function run(q: string, locale: string) {
		results = [];
		if (!q) {
			status = 'idle';
			return;
		}
		status = 'loading';
		try {
			if (!indexes[locale]) {
				const response = await fetch(`/search/${locale}.json`);
				if (!response.ok) throw new Error(String(response.status));
				indexes[locale] = await response.json();
			}
		} catch {
			status = 'unavailable';
			return;
		}
		results = search(indexes[locale], q, locale);
		status = 'ready';
	}

	$effect(() => {
		run(query, code);
	});
	const summary = $derived((results.length === 1 ? t.searchResult : t.searchResults).split('{query}'));
</script>

{#if status === 'loading'}
	<p aria-live="polite">{t.searchLoading}</p>
{:else if status === 'unavailable'}
	<p>{t.searchUnavailable} <a href="/{code}/#articles">{t.articlesHeading}</a></p>
{:else if status === 'ready'}
	<p aria-live="polite">{fill(summary[0], { count: results.length })}<q>{query}</q>{fill(summary[1] ?? '', { count: results.length })}</p>
	{#if results.length}
		<ol class="link-list results">
			{#each results as result (result.id)}
				<li class="link-list-item">
					<a class="link-list-title" href={result.url}>{result.title}</a>
					<p class="link-list-description">{result.snippet}</p>
				</li>
			{/each}
		</ol>
	{:else}
		<p><a href="/{code}/#articles">{t.searchNone}</a></p>
	{/if}
{/if}
