<script>
	import { onMount } from 'svelte';

	// Moved: this URL is from before the site had locales.
	let { data } = $props();
	onMount(() => location.replace(data.to + location.search));
</script>

<svelte:head>
	<title>Moved</title>
	<meta name="robots" content="noindex" />
	<noscript><meta http-equiv="refresh" content="0; url={data.to}" /></noscript>
	<link rel="canonical" href="https://ways-of-working.github.io{data.to}" />
</svelte:head>

<p>This page has moved to <a href={data.to}>{data.to}</a>.</p>
