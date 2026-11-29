<script lang="ts">
	import { onMount } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.ts';

	let { tone = 'light' }: { tone?: 'light' | 'dark' } = $props();
	let dark = $state(false);

	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function toggle() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		try { localStorage.setItem('oxytim-theme', dark ? 'dark' : 'light'); } catch {}
		document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d1624' : '#0b1f3a');
	}
</script>

<Button
	type="button"
	variant="outline"
	size="icon"
	onclick={toggle}
	aria-label={dark ? 'Activer le thème clair' : 'Activer le thème sombre'}
	title={dark ? 'Thème clair' : 'Thème sombre'}
	class="h-9 w-9 border-rule text-ink-muted hover:bg-wash hover:text-ink {tone === 'dark' ? 'border-white/20 text-white/75 hover:bg-white/10 hover:text-white' : ''}"
>
	{#if dark}
		<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
		</svg>
	{:else}
		<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
			<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
		</svg>
	{/if}
</Button>
