<script lang="ts">
	import { untrack } from 'svelte';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib/components/ui/select/index.ts';
	import { currencyUnit } from '#lib/currency.ts';
	import { RiArrowRightLine } from 'remixicon-svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const a = $derived(data.application);
	let status = $state(untrack(() => data.application.status));

	const statusLabels: Record<string, string> = {
		nouvelle: 'Nouvelle', 'en-cours': 'En cours', entretien: 'Entretien', acceptee: 'Acceptée', refusee: 'Refusée'
	};
	const statusItems = Object.entries(statusLabels).map(([value, label]) => ({ value, label }));

	const fields = $derived.by(() => {
		const application = data.application;
		return [
			['Référence', application.reference], ['Statut', statusLabels[application.status] ?? application.status],
			['Nom', application.nom], ['Prénom', application.prenom], ['Civilité', application.civilite],
			['Date de naissance', application.dateNaissance], ['Lieu de naissance', application.lieuNaissance],
			['Nationalité', application.nationalite], ['État civil', application.etatCivil], ['Enfants', application.nbEnfants],
			['Téléphone', application.telephone], ['E-mail', application.email], ['Adresse', application.adresse],
			['Ville', application.villeAutre || application.ville], ['Code postal', application.codePostal],
			['Poste souhaité', application.posteAutre || application.poste], ['Expérience', application.experience],
			['Disponibilité', application.disponibilite], [`Prétention (${currencyUnit(data.currency)}/mois)`, application.pretention],
			['Compétences', application.competences.join(', ')], ['Motivation', application.motivation],
			['CV', application.cvName]
		] as Array<[string, string | number | null | undefined]>;
	});
</script>

<svelte:head>
	<title>{a.prenom} {a.nom} — Candidature</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<a href="/admin/candidatures" class="admin-link text-xs">← Toutes les candidatures</a>
			<h1 class="section-title mt-5">{a.prenom} {a.nom}</h1>
			<div class="mt-3 flex flex-wrap items-center gap-3">
				<p class="text-sm text-ink-muted">Reçue le {new Date(a.createdAt).toLocaleDateString('fr-FR')}</p>
				<Badge variant="outline" class="status-badge tag-{a.status}">{statusLabels[a.status] ?? a.status}</Badge>
			</div>
		</div>
		<Button href={'/admin/' + a.id + '/cv'} class="gap-2 bg-brand text-white hover:bg-brand-hover">
			Télécharger le CV <RiArrowRightLine class="h-4 w-4" />
		</Button>
	</div>

	<div class="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
		<section class="admin-panel p-6">
			<h2 class="admin-section-title">Dossier de candidature</h2>
			<dl class="mt-6 border-t border-rule">
				{#each fields as [label, value]}
					<div class="grid gap-1 border-b border-rule-soft py-3 sm:grid-cols-[11rem_1fr]">
						<dt class="admin-meta">{label}</dt>
						<dd class="whitespace-pre-wrap text-sm text-ink">{value || '—'}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<aside class="admin-panel h-fit p-6">
			<h2 class="admin-section-title">Statut</h2>
			{#if form?.error}<p class="notice notice-error mt-4" role="alert">{form.error}</p>{/if}
			<form method="POST" action="?/updateStatus" class="mt-6 space-y-4">
				<div class="field">
					<Label for="status" class="admin-meta">Étape du dossier</Label>
					<Select type="single" bind:value={status} name="status" items={statusItems}>
						<SelectTrigger id="status" class="w-full border-field bg-surface data-[size=default]:h-11">
							<SelectValue placeholder="Choisir un statut" />
						</SelectTrigger>
						<SelectContent>
							{#each statusItems as item (item.value)}<SelectItem value={item.value} label={item.label}>{item.label}</SelectItem>{/each}
						</SelectContent>
					</Select>
				</div>
				<Button type="submit" class="w-full bg-brand text-white hover:bg-brand-hover">Enregistrer</Button>
			</form>
			<form method="POST" action="?/delete" class="mt-6 border-t border-rule pt-4" onsubmit={(event) => { if (!confirm('Supprimer cette candidature ?')) event.preventDefault(); }}>
				<Button type="submit" variant="link" size="sm" class="admin-link admin-link-danger h-auto p-0">Supprimer la candidature</Button>
			</form>
		</aside>
	</div>
</div>
