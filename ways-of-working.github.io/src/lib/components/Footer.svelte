<script lang="ts">
	import { ContainerWithFixedWidth } from '@lilydesignsystem/svelte-headless';
	import { REPOSITORY } from '#lib/site.js';
</script>

<footer class="site-footer">
	<ContainerWithFixedWidth maxWidth="64rem">
		<p>
			<a href={REPOSITORY}>Ways Of Working</a> — how people work, especially together in teams ·
			<a href="https://joelparkerhenderson.com">Joel Parker Henderson</a>
		</p>
		<p class="site-footer-notice">
			Suggestions and corrections are welcome: <a href="{REPOSITORY}/issues">open an issue</a> or a pull request.
		</p>
	</ContainerWithFixedWidth>
</footer>
