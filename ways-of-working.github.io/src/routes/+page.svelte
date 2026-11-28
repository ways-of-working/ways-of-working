<script>
	import { SITE_URL } from '#lib/site.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.home.title}</title>
	<link rel="canonical" href="{SITE_URL}/" />
</svelte:head>

<div class="intro">
	<h1>{data.home.title}</h1>
	<p>{data.home.description}</p>
	<p class="button-row">
		<a class="button" href="/doc/">Browse all {data.count} articles</a>
		<a class="button secondary" href="/doc/glossary/">Glossary</a>
	</p>
</div>
<div class="prose">
	{@html data.home.html}
</div>
