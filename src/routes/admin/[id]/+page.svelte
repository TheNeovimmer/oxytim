<script lang="ts">
	import { untrack } from 'svelte';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent } from '#lib/components/ui/card/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib/components/ui/select/index.ts';
	import { currencyUnit } from '#lib/currency.ts';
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

<div class="site-shell py-12 lg:py-16">
	<a href="/admin" class="inline-link text-sm">← Toutes les candidatures</a>
	<h1 class="display mt-6 text-3xl sm:text-4xl">{a.prenom} {a.nom}</h1>
	<div class="mt-3 flex flex-wrap items-center gap-3">
		<p class="text-sm text-ink-subtle">Reçue le {new Date(a.createdAt).toLocaleDateString('fr-FR')}</p>
		<Badge variant="outline" class="status-badge tag-{a.status}">{statusLabels[a.status] ?? a.status}</Badge>
	</div>

	<div class="mt-10 grid gap-8 lg:grid-cols-[1fr_18rem]">
		<Card class="gap-0 rounded-none border border-rule bg-surface py-0 shadow-none ring-0">
			<CardContent class="p-6">
				<h2 class="text-xl font-bold tracking-tight text-ink">Dossier de candidature</h2>
				<dl class="mt-6 border-t border-rule">
					{#each fields as [label, value]}
						<div class="grid gap-1 border-b border-rule-soft py-3 sm:grid-cols-[11rem_1fr]">
							<dt class="text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">{label}</dt>
							<dd class="whitespace-pre-wrap text-sm text-ink">{value || '—'}</dd>
						</div>
					{/each}
				</dl>
				<Button href={'/admin/' + a.id + '/cv'} class="mt-6 bg-brand text-white hover:bg-brand-hover">Télécharger le CV</Button>
			</CardContent>
		</Card>

		<Card class="h-fit gap-0 rounded-none border border-rule bg-surface py-0 shadow-none ring-0">
			<CardContent class="p-6">
				<h2 class="text-xl font-bold tracking-tight text-ink">Statut</h2>
				{#if form?.error}<p class="notice notice-error mt-4" role="alert">{form.error}</p>{/if}
				<form method="POST" action="?/updateStatus" class="mt-6 space-y-4">
					<div class="field">
						<Label for="status">Étape du dossier</Label>
						<Select type="single" bind:value={status} name="status" items={statusItems}>
							<SelectTrigger id="status" class="w-full border-field bg-surface data-[size=default]:h-11">
								<SelectValue placeholder="Choisir un statut" />
							</SelectTrigger>
							<SelectContent>
								{#each statusItems as item (item.value)}
									<SelectItem value={item.value} label={item.label}>{item.label}</SelectItem>
								{/each}
							</SelectContent>
						</Select>
					</div>
					<Button type="submit" class="w-full bg-brand text-white hover:bg-brand-hover">Enregistrer</Button>
				</form>
				<form method="POST" action="?/delete" class="mt-6 border-t border-rule pt-4" onsubmit={(event) => { if (!confirm('Supprimer cette candidature ?')) event.preventDefault(); }}>
					<Button type="submit" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-danger underline decoration-1 underline-offset-4">Supprimer la candidature</Button>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
