<script lang="ts">
	import { Avatar, AvatarFallback } from '#lib/components/ui/avatar/index.ts';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent } from '#lib/components/ui/card/index.ts';
	import { Table } from '#lib/components/ui/table/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const statusLabels: Record<string, string> = {
		nouvelle: 'Nouvelle', 'en-cours': 'En cours', entretien: 'Entretien', acceptee: 'Acceptée', refusee: 'Refusée'
	};

	const cards = $derived([
		{ label: 'Candidatures', value: data.total, note: 'Toutes candidatures confondues', href: '/admin/candidatures' },
		{ label: 'Postes ouverts', value: data.openPostes, note: 'Visibles sur le site public', href: '/admin/postes' },
		{ label: 'Messages non lus', value: data.unread, note: 'À traiter par l’équipe', href: '/admin/messages' }
	]);

	function initials(prenom: string, nom: string): string {
		return ((prenom[0] ?? '') + (nom[0] ?? '')).toUpperCase();
	}
</script>

<svelte:head>
	<title>Vue d’ensemble — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="flex flex-wrap items-end justify-between gap-5 border-b border-rule pb-7">
		<div>
			<p class="eyebrow">Administration</p>
			<h1 class="section-title mt-5">Vue d’ensemble</h1>
			<p class="lede mt-3 text-base">L’activité du recrutement en un coup d’œil.</p>
		</div>
		<Button href="/admin/postes/nouveau" class="bg-brand text-white hover:bg-brand-hover">Nouveau poste <span aria-hidden="true">→</span></Button>
	</div>

	<div class="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-3">
		{#each cards as card}
			<a href={card.href} class="group block">
				<Card class="h-full gap-0 rounded-none border-0 bg-surface py-0 shadow-none ring-0 transition-colors group-hover:bg-wash">
					<CardContent class="p-6">
						<div class="flex items-start justify-between gap-3">
							<p class="text-3xl font-bold tabular-nums tracking-tight text-ink">{card.value}</p>
							<span class="text-sm text-ink-subtle transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
						</div>
						<p class="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">{card.label}</p>
						<p class="mt-4 border-t border-rule-soft pt-3 text-xs text-ink-muted">{card.note}</p>
					</CardContent>
				</Card>
			</a>
		{/each}
	</div>

	<section class="mt-10">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<div>
				<p class="eyebrow">Suivi</p>
				<h2 class="mt-3 text-lg font-bold tracking-tight text-ink">Pipeline de recrutement</h2>
			</div>
			<a href="/admin/candidatures" class="inline-link text-xs">Toutes les candidatures <span aria-hidden="true">→</span></a>
		</div>
		<div class="mt-5 border-t border-rule">
			{#each Object.entries(statusLabels) as [key, label]}
				{@const count = data.counts[key] ?? 0}
				{@const width = data.total ? Math.round((count / data.total) * 100) : 0}
				<a href={'/admin/candidatures?statut=' + key} class="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-4 border-b border-rule-soft py-3.5 text-sm transition-colors hover:bg-wash">
					<Badge variant="outline" class="status-badge tag-{key}">{label}</Badge>
					<span class="block h-1.5 bg-wash"><span class="block h-full bg-brand" style:width={width + '%'}></span></span>
					<span class="text-right font-semibold tabular-nums text-ink">{count}</span>
				</a>
			{/each}
		</div>
	</section>

	<div class="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
		<section class="min-w-0">
			<div class="flex items-center justify-between gap-4">
				<h2 class="text-lg font-bold tracking-tight text-ink">Dernières candidatures</h2>
				<a href="/admin/candidatures" class="inline-link text-xs">Tout voir <span aria-hidden="true">→</span></a>
			</div>
			<div class="mt-4 border-t border-rule">
				<Table class="min-w-[560px] text-left">
					<thead>
						<tr class="border-b border-rule text-[11px] font-bold uppercase tracking-[0.12em] text-ink-subtle">
							<th class="py-3 pr-4">Candidat</th><th class="py-3 pr-4">Poste</th><th class="py-3">Statut</th>
						</tr>
					</thead>
					<tbody>
						{#each data.applications as application (application.id)}
							<tr class="border-b border-rule-soft">
								<td class="py-3.5 pr-4">
									<a class="flex items-center gap-3 font-semibold text-ink underline decoration-1 underline-offset-4" href={'/admin/' + application.id}>
										<Avatar class="h-8 w-8 border border-rule" aria-hidden="true">
											<AvatarFallback class="bg-wash text-[11px] font-bold text-ink">{initials(application.prenom, application.nom)}</AvatarFallback>
										</Avatar>
										{application.prenom} {application.nom}
									</a>
									<p class="pl-11 pt-0.5 font-mono text-[11px] text-ink-subtle">{application.reference}</p>
								</td>
								<td class="py-3.5 pr-4 text-ink-muted">{application.poste}</td>
								<td class="py-3.5"><Badge variant="outline" class="status-badge tag-{application.status}">{statusLabels[application.status] ?? application.status}</Badge></td>
							</tr>
						{:else}
							<tr><td colspan="3" class="py-10 text-center text-ink-subtle">Aucune candidature.</td></tr>
						{/each}
					</tbody>
				</Table>
			</div>
		</section>

		<div class="space-y-10">
			<section>
				<div class="flex items-center justify-between gap-3">
					<h2 class="text-lg font-bold tracking-tight text-ink">Postes</h2>
					<a href="/admin/postes" class="inline-link text-xs">Gérer <span aria-hidden="true">→</span></a>
				</div>
				<div class="mt-4 border-t border-rule">
					{#each data.postes.slice(0, 4) as poste}
						<div class="flex items-center justify-between gap-3 border-b border-rule-soft py-3 text-sm">
							<a href={'/admin/postes/' + poste.id} class="font-semibold text-ink underline decoration-1 underline-offset-4">{poste.titre}</a>
							<span class="shrink-0 text-xs text-ink-subtle">{poste.statut === 'ouvert' ? 'Ouvert' : 'Fermé'}</span>
						</div>
					{:else}
						<p class="py-4 text-sm text-ink-subtle">Aucun poste.</p>
					{/each}
				</div>
			</section>

			<section>
				<div class="flex items-center justify-between gap-3">
					<h2 class="text-lg font-bold tracking-tight text-ink">Derniers messages</h2>
					<a href="/admin/messages" class="inline-link text-xs">Boîte de réception <span aria-hidden="true">→</span></a>
				</div>
				<div class="mt-4 border-t border-rule">
					{#each data.messages as message}
						<a href="/admin/messages" class="flex flex-wrap items-center justify-between gap-2 border-b border-rule-soft py-3 text-sm transition-colors hover:bg-wash">
							<span class="font-semibold text-ink">{message.nom} · {message.sujet}</span>
							<Badge variant="outline" class="status-badge tag-{message.lu ? 'refusee' : 'nouvelle'}">{message.lu ? 'Lu' : 'Non lu'}</Badge>
						</a>
					{:else}
						<p class="py-4 text-sm text-ink-subtle">Aucun message.</p>
					{/each}
				</div>
			</section>
		</div>
	</div>
</div>
