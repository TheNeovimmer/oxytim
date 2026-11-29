<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Table } from '#lib/components/ui/table/index.ts';
	import { salaryLabel } from '#lib/currency.ts';
	import { RiAddLine } from 'remixicon-svelte';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
	let selectedIds = $state<string[]>([]);
</script>

<svelte:head>
	<title>Postes — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<p class="eyebrow">Offres</p>
			<h1 class="section-title mt-5">Postes</h1>
			<p class="lede mt-3 text-base">{data.postes.length} poste{data.postes.length > 1 ? 's' : ''} enregistré{data.postes.length > 1 ? 's' : ''}. Créez et pilotez les offres visibles sur le site public.</p>
		</div>
		<Button href="/admin/postes/nouveau" class="gap-2 bg-brand text-white hover:bg-brand-hover">
			<RiAddLine class="h-4 w-4" /> Nouveau poste
		</Button>
	</div>

	{#if form?.error}<p class="notice notice-error mt-6" role="alert">{form.error}</p>{/if}

	<form id="postes-bulk" method="POST" class="admin-toolbar mt-7">
		<input type="checkbox" aria-label="Tout sélectionner" class="h-4 w-4 accent-brand" checked={data.postes.length > 0 && selectedIds.length === data.postes.length} onchange={(event) => selectedIds = event.currentTarget.checked ? data.postes.map((item) => item.id) : []} />
		<span class="text-xs font-bold text-ink">{selectedIds.length} sélectionné{selectedIds.length > 1 ? 's' : ''}</span>
		<Button type="submit" formaction="?/bulkStatus" name="statut" value="ouvert" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Ouvrir</Button>
		<Button type="submit" formaction="?/bulkStatus" name="statut" value="ferme" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Fermer</Button>
		<Button type="submit" formaction="?/bulkDelete" variant="outline" size="sm" class="border-danger/50 bg-surface text-danger hover:bg-danger-bg" onclick={(event) => { if (!confirm(`Supprimer ${selectedIds.length} poste(s) ? Les candidatures seront conservées.`)) event.preventDefault(); }}>Supprimer</Button>
	</form>

	<div class="admin-table-wrap mt-5">
		<Table class="admin-table min-w-[860px] text-left">
			<thead>
				<tr class="border-b border-rule">
					<th class="py-3 pr-3"><span class="sr-only">Sélection</span></th>
					<th class="py-3 pr-5">Poste</th><th class="py-3 pr-5">Contrat</th><th class="py-3 pr-5">Salaire / mois</th><th class="py-3 pr-5">Ville</th><th class="py-3 pr-5">Candidatures</th><th class="py-3 pr-5">Statut</th><th class="py-3">Actions</th>
				</tr>
			</thead>
			<tbody>
				{#each data.postes as poste (poste.id)}
					<tr class="border-b border-rule-soft align-middle last:border-0">
						<td class="py-4 pr-3"><input type="checkbox" name="id" value={poste.id} form="postes-bulk" bind:group={selectedIds} aria-label={'Sélectionner ' + poste.titre} class="h-4 w-4 accent-brand" /></td>
						<td class="py-4 pr-5"><a class="admin-link font-bold" href={'/admin/postes/' + poste.id}>{poste.titre}</a></td>
						<td class="py-4 pr-5 text-ink-muted">{poste.contrat}</td>
						<td class="py-4 pr-5 whitespace-nowrap text-ink-muted">{salaryLabel(poste.salaireMin, poste.salaireMax, data.currency)}</td>
						<td class="py-4 pr-5 text-ink-muted">{poste.ville}</td>
						<td class="py-4 pr-5 font-bold tabular-nums text-ink">{poste.candidatures}</td>
						<td class="py-4 pr-5"><Badge variant="outline" class="status-badge tag-{poste.statut === 'ouvert' ? 'acceptee' : 'refusee'}">{poste.statut === 'ouvert' ? 'Ouvert' : 'Fermé'}</Badge></td>
						<td class="py-4">
							<div class="flex flex-wrap items-center gap-3">
								<Button href={'/admin/postes/' + poste.id} variant="link" size="sm" class="admin-link h-auto p-0">Modifier</Button>
								<form method="POST" action="?/toggle">
									<input type="hidden" name="id" value={poste.id} />
									<Button type="submit" variant="link" size="sm" class="admin-link h-auto p-0">{poste.statut === 'ouvert' ? 'Fermer' : 'Ouvrir'}</Button>
								</form>
								<form method="POST" action="?/delete" onsubmit={(event) => { if (!confirm('Supprimer ce poste ? Les candidatures seront conservées.')) event.preventDefault(); }}>
									<input type="hidden" name="id" value={poste.id} />
									<Button type="submit" variant="link" size="sm" class="admin-link admin-link-danger h-auto p-0">Supprimer</Button>
								</form>
							</div>
						</td>
					</tr>
				{:else}
					<tr><td colspan="8" class="admin-empty">Aucun poste. Créez-en un pour commencer.</td></tr>
				{/each}
			</tbody>
		</Table>
	</div>
</div>
