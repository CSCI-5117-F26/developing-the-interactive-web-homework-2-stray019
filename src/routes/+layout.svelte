<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="https://unpkg.com/7.css">
	<link rel="icon" href={favicon} />
	
</svelte:head>

{@render children()}
