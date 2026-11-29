<script lang="ts">
	import PosteForm from '#lib/components/admin/PosteForm.svelte';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
</script>

<svelte:head>
	<title>{data.poste.titre} — Modifier le poste</title>
</svelte:head>

<div>
	<a href="/admin/postes" class="inline-link text-sm">← Tous les postes</a>
	<h1 class="section-title mt-6">Modifier le poste</h1>
	<p class="lede mt-3 text-base">{data.poste.titre}</p>
	<div class="mt-8"><PosteForm poste={data.poste} {form} currency={data.currency} /></div>
</div>
