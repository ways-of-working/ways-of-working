<script>
	import { page } from '$app/state';
	import { SITE_TITLE } from '#lib/site.js';
</script>

<svelte:head>
	<title>{page.status} · {SITE_TITLE}</title>
</svelte:head>

<div class="intro">
	<h1>Page not found</h1>
	<p>That page doesn't exist ({page.status}). It may have moved, or the link was mistyped.</p>
	<p><a href="/">Home</a> · <a href="/doc/">All articles</a></p>
</div>
