<script>
	import { SITE_TITLE, SITE_URL } from '#lib/site.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>Articles · {SITE_TITLE}</title>
	<link rel="canonical" href="{SITE_URL}/doc/" />
</svelte:head>

<div class="intro">
	<h1>Articles</h1>
	<p>{data.docs.length} articles about ways of working: ideas, ground rules, working agreements, and practices from teams and authors.</p>
</div>
<ul class="link-list">
	{#each data.docs as doc (doc.slug)}
		<li class="link-list-item">
			<a class="link-list-title" href="/doc/{doc.slug}/">{doc.title}</a>
			{#if doc.description}<p class="link-list-description">{doc.description}</p>{/if}
		</li>
	{/each}
</ul>
