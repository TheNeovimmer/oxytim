<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Table } from '#lib/components/ui/table/index.ts';
	import { salaryLabel } from '#lib/currency.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
	let selectedIds = $state<string[]>([]);
</script>

<svelte:head>
	<title>Postes — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<p class="eyebrow">Administration</p>
			<h1 class="section-title mt-5">Postes</h1>
			<p class="lede mt-3 text-base">Créez et pilotez les offres visibles sur le site public.</p>
		</div>
		<Button href="/admin/postes/nouveau" class="bg-brand text-white hover:bg-brand-hover">Nouveau poste <span aria-hidden="true">→</span></Button>
	</div>

	{#if form?.error}<p class="notice notice-error mt-6" role="alert">{form.error}</p>{/if}

	<form id="postes-bulk" method="POST" class="mt-8 flex flex-wrap items-center gap-3 border border-rule bg-wash px-4 py-3">
		<input type="checkbox" aria-label="Tout sélectionner" class="h-4 w-4 accent-brand" checked={data.postes.length > 0 && selectedIds.length === data.postes.length} onchange={(event) => selectedIds = event.currentTarget.checked ? data.postes.map((item) => item.id) : []} />
		<span class="text-xs font-semibold text-ink">{selectedIds.length} sélectionné{selectedIds.length > 1 ? 's' : ''}</span>
		<Button type="submit" formaction="?/bulkStatus" name="statut" value="ouvert" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Ouvrir</Button>
		<Button type="submit" formaction="?/bulkStatus" name="statut" value="ferme" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Fermer</Button>
		<Button type="submit" formaction="?/bulkDelete" variant="outline" size="sm" class="border-danger/50 bg-surface text-danger hover:bg-danger-bg" onclick={(event) => { if (!confirm(`Supprimer ${selectedIds.length} poste(s) ? Les candidatures seront conservées.`)) event.preventDefault(); }}>Supprimer</Button>
	</form>

	<div class="border-x border-b border-rule">
		<Table class="min-w-[800px] text-left">
			<thead>
				<tr class="border-b border-rule text-[11px] font-bold uppercase tracking-[0.12em] text-ink-subtle">
					<th class="py-3 pr-3"><span class="sr-only">Sélection</span></th>
					<th class="py-3 pr-5">Poste</th><th class="py-3 pr-5">Contrat</th><th class="py-3 pr-5">Salaire / mois</th><th class="py-3 pr-5">Ville</th><th class="py-3 pr-5">Candidatures</th><th class="py-3 pr-5">Statut</th><th class="py-3">Actions</th>
				</tr>
			</thead>
			<tbody>
				{#each data.postes as poste (poste.id)}
					<tr class="border-b border-rule-soft align-middle">
						<td class="py-4 pr-3"><input type="checkbox" name="id" value={poste.id} form="postes-bulk" bind:group={selectedIds} aria-label={'Sélectionner ' + poste.titre} class="h-4 w-4 accent-brand" /></td>
						<td class="py-4 pr-5"><a class="font-semibold text-ink underline decoration-1 underline-offset-4" href={'/admin/postes/' + poste.id}>{poste.titre}</a></td>
						<td class="py-4 pr-5 text-ink-muted">{poste.contrat}</td>
						<td class="py-4 pr-5 whitespace-nowrap text-ink-muted">{salaryLabel(poste.salaireMin, poste.salaireMax, data.currency)}</td>
						<td class="py-4 pr-5 text-ink-muted">{poste.ville}</td>
						<td class="py-4 pr-5 font-semibold">{poste.candidatures}</td>
						<td class="py-4 pr-5"><Badge variant="outline" class="status-badge tag-{poste.statut === 'ouvert' ? 'acceptee' : 'refusee'}">{poste.statut === 'ouvert' ? 'Ouvert' : 'Fermé'}</Badge></td>
						<td class="py-4">
							<div class="flex flex-wrap items-center gap-3">
								<Button href={'/admin/postes/' + poste.id} variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-ink underline decoration-1 underline-offset-4">Modifier</Button>
								<form method="POST" action="?/toggle">
									<input type="hidden" name="id" value={poste.id} />
									<Button type="submit" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-ink-muted underline decoration-1 underline-offset-4">{poste.statut === 'ouvert' ? 'Fermer' : 'Ouvrir'}</Button>
								</form>
								<form method="POST" action="?/delete" onsubmit={(event) => { if (!confirm('Supprimer ce poste ? Les candidatures seront conservées.')) event.preventDefault(); }}>
									<input type="hidden" name="id" value={poste.id} />
									<Button type="submit" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-danger underline decoration-1 underline-offset-4">Supprimer</Button>
								</form>
							</div>
						</td>
					</tr>
				{:else}
					<tr><td colspan="8" class="py-12 text-center text-ink-subtle">Aucun poste. Créez-en un pour commencer.</td></tr>
				{/each}
			</tbody>
		</Table>
	</div>
</div>
