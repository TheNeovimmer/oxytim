<script lang="ts">
	import PosteForm from '#lib/components/admin/PosteForm.svelte';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Nouveau poste — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<a href="/admin/postes" class="admin-link text-xs">← Tous les postes</a>
			<h1 class="section-title mt-5">Nouveau poste</h1>
			<p class="lede mt-3 text-base">Définissez les informations visibles par les candidats.</p>
		</div>
	</div>
	<div class="mt-8"><PosteForm {form} currency={data.currency} /></div>
</div>
