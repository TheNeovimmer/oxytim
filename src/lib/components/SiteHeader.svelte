<script lang="ts">
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';

	let { recruiterName = 'Équipe recrutement' }: { recruiterName?: string } = $props();
	let open = $state(false);
</script>

<header class="sticky top-0 z-50 border-b border-white/15 bg-[#0b1f3a]">
	<div class="site-shell flex h-16 items-center justify-between gap-6">
		<a href="/" class="flex items-center gap-3" onclick={() => (open = false)}>
			<img src="/logo.png" alt="Oxytim" class="h-8 w-auto" />
			<span class="hidden border-l border-white/20 pl-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60 sm:block">Recrutement</span>
		</a>

		<nav class="hidden items-center gap-8 text-sm text-white/70 md:flex" aria-label="Navigation principale">
			<a class="underline-offset-[6px] hover:text-white hover:underline" href="/#postes">Nos postes</a>
			<a class="underline-offset-[6px] hover:text-white hover:underline" href="/#processus">Processus</a>
			<a class="underline-offset-[6px] hover:text-white hover:underline" href="/contact">Contact</a>
		</nav>

		<div class="flex items-center gap-3">
			<ThemeToggle tone="dark" />
			<a href="/contact" class="hidden items-center gap-2 border-r border-white/20 pr-5 lg:inline-flex" aria-label={'Contacter ' + recruiterName}>
				<img src="/api/avatar" alt="" class="h-8 w-8 border border-white/30 object-cover" />
				<span class="text-xs text-white/70">{recruiterName}</span>
			</a>
			<a href="/candidature" class="hidden items-center gap-2 bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover md:inline-flex">Postuler <span aria-hidden="true">→</span></a>
		</div>

		<button type="button" class="p-2 text-white md:hidden" aria-label="Ouvrir le menu" aria-expanded={open} onclick={() => (open = !open)}>
			<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
		</button>
	</div>

	{#if open}
		<nav class="border-t border-white/15 bg-[#0b1f3a] px-4 py-4 md:hidden" aria-label="Navigation mobile">
			<a class="block py-2 text-white/80" href="/#postes" onclick={() => (open = false)}>Nos postes</a>
			<a class="block py-2 text-white/80" href="/#processus" onclick={() => (open = false)}>Processus</a>
			<a class="block py-2 text-white/80" href="/contact" onclick={() => (open = false)}>Contact</a>
			<a class="mt-4 flex items-center gap-3 border-t border-white/15 pt-4 text-white/80" href="/contact" onclick={() => (open = false)}>
				<img src="/api/avatar" alt="" class="h-9 w-9 border border-white/30 object-cover" />
				<span class="text-sm">{recruiterName} · nous contacter</span>
			</a>
			<a class="mt-3 inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-bold text-white" href="/candidature" onclick={() => (open = false)}>Postuler <span aria-hidden="true">→</span></a>
		</nav>
	{/if}
</header>
