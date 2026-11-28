<script lang="ts">
	import { search, type SearchRecord } from '#lib/search.js';

	// Results for `query` from static/search.json, fetched once, in the browser.
	let { query }: { query: string } = $props();

	let status = $state<'idle' | 'loading' | 'ready' | 'unavailable'>('idle');
	let index: { records: SearchRecord[] } | null = null;
	let results = $state<ReturnType<typeof search>>([]);

	async function run(q: string) {
		results = [];
		if (!q) {
			status = 'idle';
			return;
		}
		status = 'loading';
		try {
			if (!index) {
				const response = await fetch('/search.json');
				if (!response.ok) throw new Error(String(response.status));
				index = await response.json();
			}
		} catch {
			status = 'unavailable';
			return;
		}
		results = search(index!, q);
		status = 'ready';
	}

	$effect(() => {
		run(query);
	});
</script>

{#if status === 'loading'}
	<p aria-live="polite">Searching…</p>
{:else if status === 'unavailable'}
	<p>Search is unavailable right now. Try the <a href="/doc/">list of articles</a>.</p>
{:else if status === 'ready'}
	<p aria-live="polite">
		{results.length}
		{results.length === 1 ? 'result' : 'results'} for <q>{query}</q>
	</p>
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
		<p>Try fewer or different words, or browse the <a href="/doc/">list of articles</a>.</p>
	{/if}
{/if}
