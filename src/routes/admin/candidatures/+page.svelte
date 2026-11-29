<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib/components/ui/select/index.ts';
	import { Table } from '#lib/components/ui/table/index.ts';
	import { RiDownloadLine, RiSearchLine } from 'remixicon-svelte';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();

	const statusLabels: Record<string, string> = {
		nouvelle: 'Nouvelle', 'en-cours': 'En cours', entretien: 'Entretien', acceptee: 'Acceptée', refusee: 'Refusée'
	};
	const statusItems = Object.entries(statusLabels).map(([value, label]) => ({ value, label }));
	let selectedIds = $state<string[]>([]);
	let bulkStatus = $state('nouvelle');
	const exportHref = $derived.by(() => {
		const params = new URLSearchParams();
		if (data.filters.statut) params.set('statut', data.filters.statut);
		if (data.filters.posteId) params.set('poste', data.filters.posteId);
		if (data.filters.q) params.set('q', data.filters.q);
		const query = params.toString();
		return '/admin/candidatures/export' + (query ? '?' + query : '');
	});
</script>

<svelte:head>
	<title>Candidatures — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<p class="eyebrow">Pipeline</p>
			<h1 class="section-title mt-5">Candidatures</h1>
			<p class="lede mt-3 text-base">{data.applications.length} résultat{data.applications.length > 1 ? 's' : ''} affiché{data.applications.length > 1 ? 's' : ''}. Filtrez par poste, statut ou mot-clé.</p>
		</div>
		<Button href={exportHref} variant="outline" class="gap-2 border-field bg-surface text-ink hover:bg-wash">
			<RiDownloadLine class="h-4 w-4" /> Exporter CSV
		</Button>
	</div>

	{#if form?.error}<p class="notice notice-error mt-6" role="alert">{form.error}</p>{/if}

	<div class="admin-panel mt-7 p-5">
		<form method="GET" class="grid gap-4 sm:grid-cols-[1fr_1fr_1.4fr_auto] sm:items-end">
			<div class="field">
				<label for="f-poste" class="admin-meta">Poste</label>
				<select id="f-poste" name="poste" value={data.filters.posteId}>
					<option value="">Tous les postes</option>
					{#each data.postes as poste}<option value={poste.id}>{poste.titre}</option>{/each}
				</select>
			</div>
			<div class="field">
				<label for="f-statut" class="admin-meta">Statut</label>
				<select id="f-statut" name="statut" value={data.filters.statut}>
					<option value="">Tous les statuts</option>
					{#each Object.entries(statusLabels) as [key, label]}<option value={key}>{label}</option>{/each}
				</select>
			</div>
			<div class="field">
				<label for="f-q" class="admin-meta">Recherche</label>
				<Input id="f-q" name="q" value={data.filters.q} placeholder="Nom, e-mail, référence…" class="h-11 border-field bg-surface" />
			</div>
			<div class="flex items-center gap-3">
				<Button type="submit" class="gap-2 bg-brand text-white hover:bg-brand-hover">
					<RiSearchLine class="h-4 w-4" /> Filtrer
				</Button>
				<a href="/admin/candidatures" class="admin-link">Réinitialiser</a>
			</div>
		</form>
	</div>

	<div class="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-y border-rule py-3 text-xs text-ink-muted">
		{#each Object.entries(statusLabels) as [key, label]}<span>{label} : <strong class="font-bold tabular-nums text-ink">{data.counts[key] ?? 0}</strong></span>{/each}
	</div>

	<form id="candidatures-bulk" method="POST" class="admin-toolbar mt-5">
		<span class="text-xs font-bold text-ink">{selectedIds.length} sélectionnée{selectedIds.length > 1 ? 's' : ''}</span>
		<div class="w-44">
			<Select type="single" bind:value={bulkStatus} name="status" items={statusItems}>
				<SelectTrigger aria-label="Statut à appliquer" class="h-9 w-full border-field bg-surface">
					<SelectValue placeholder="Statut" />
				</SelectTrigger>
				<SelectContent>
					{#each statusItems as item (item.value)}<SelectItem value={item.value} label={item.label}>{item.label}</SelectItem>{/each}
				</SelectContent>
			</Select>
		</div>
		<Button type="submit" formaction="?/bulkStatus" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Appliquer</Button>
		<Button type="submit" formaction="?/bulkDelete" variant="outline" size="sm" class="border-danger/50 bg-surface text-danger hover:bg-danger-bg" onclick={(event) => { if (!confirm(`Supprimer ${selectedIds.length} candidature(s) ?`)) event.preventDefault(); }}>Supprimer</Button>
	</form>

	<div class="admin-table-wrap mt-5">
		<Table class="admin-table min-w-[820px] text-left">
			<thead>
				<tr class="border-b border-rule">
					<th class="py-3 pr-3">
						<input type="checkbox" form="candidatures-bulk" aria-label="Tout sélectionner" class="h-4 w-4 accent-brand" checked={data.applications.length > 0 && selectedIds.length === data.applications.length} onchange={(event) => selectedIds = event.currentTarget.checked ? data.applications.map((item) => item.id) : []} />
					</th>
					<th class="py-3 pr-5">Référence</th><th class="py-3 pr-5">Candidat</th><th class="py-3 pr-5">Poste</th><th class="py-3 pr-5">Date</th><th class="py-3 pr-5">Statut</th><th class="py-3">Actions</th>
				</tr>
			</thead>
			<tbody>
				{#each data.applications as application (application.id)}
					<tr class="border-b border-rule-soft align-top last:border-0">
						<td class="py-4 pr-3"><input type="checkbox" name="id" value={application.id} form="candidatures-bulk" bind:group={selectedIds} aria-label={'Sélectionner ' + application.prenom + ' ' + application.nom} class="h-4 w-4 accent-brand" /></td>
						<td class="py-4 pr-5 font-mono text-xs text-ink-muted">{application.reference}</td>
						<td class="py-4 pr-5">
							<a class="admin-link font-bold" href={'/admin/' + application.id}>{application.prenom} {application.nom}</a>
							<p class="mt-0.5 text-xs text-ink-subtle">{application.email}</p>
						</td>
						<td class="py-4 pr-5 text-ink-muted">{application.poste}</td>
						<td class="py-4 pr-5 whitespace-nowrap text-ink-muted">{new Date(application.createdAt).toLocaleDateString('fr-FR')}</td>
						<td class="py-4 pr-5"><Badge variant="outline" class="status-badge tag-{application.status}">{statusLabels[application.status] ?? application.status}</Badge></td>
						<td class="py-4">
							<div class="flex flex-wrap items-center gap-3">
								<form method="POST" action="?/updateStatus">
									<input type="hidden" name="id" value={application.id} />
									<select name="status" aria-label={'Statut de ' + application.prenom + ' ' + application.nom} class="border border-field bg-surface px-2 py-1.5 text-xs text-ink" value={application.status} onchange={(event) => event.currentTarget.form?.requestSubmit()}>
										{#each Object.entries(statusLabels) as [key, label]}<option value={key}>{label}</option>{/each}
									</select>
								</form>
								<form method="POST" action="?/delete" onsubmit={(event) => { if (!confirm('Supprimer cette candidature ?')) event.preventDefault(); }}>
									<input type="hidden" name="id" value={application.id} />
									<Button type="submit" variant="link" size="sm" class="admin-link admin-link-danger h-auto p-0">Supprimer</Button>
								</form>
							</div>
						</td>
					</tr>
				{:else}
					<tr><td colspan="7" class="admin-empty">Aucune candidature pour ces critères.</td></tr>
				{/each}
			</tbody>
		</Table>
	</div>
</div>
