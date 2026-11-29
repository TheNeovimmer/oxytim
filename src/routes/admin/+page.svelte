<script lang="ts">
	import { Avatar, AvatarFallback } from '#lib/components/ui/avatar/index.ts';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Table } from '#lib/components/ui/table/index.ts';
	import { RiAddLine, RiArrowRightLine } from 'remixicon-svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const statusLabels: Record<string, string> = {
		nouvelle: 'Nouvelle', 'en-cours': 'En cours', entretien: 'Entretien', acceptee: 'Acceptée', refusee: 'Refusée'
	};

	const cards = $derived([
		{ label: 'Candidatures', value: data.total, note: 'Toutes candidatures confondues', href: '/admin/candidatures' },
		{ label: 'À traiter', value: data.counts.nouvelle ?? 0, note: 'Nouveaux dossiers reçus', href: '/admin/candidatures?statut=nouvelle' },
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
	<div class="admin-head">
		<div>
			<p class="eyebrow">Pilotage</p>
			<h1 class="section-title mt-5">Vue d’ensemble</h1>
			<p class="lede mt-3 text-base">L’activité du recrutement en un coup d’œil.</p>
		</div>
		<Button href="/admin/postes/nouveau" class="gap-2 bg-brand text-white hover:bg-brand-hover">
			<RiAddLine class="h-4 w-4" /> Nouveau poste
		</Button>
	</div>

	<div class="mt-7 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
		{#each cards as card}
			<a href={card.href} class="admin-metric group">
				<p class="admin-meta">{card.label}</p>
				<p class="admin-metric-number mt-4">{card.value}</p>
				<div class="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-3">
					<span class="text-xs leading-5 text-ink-muted">{card.note}</span>
					<RiArrowRightLine class="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5" />
				</div>
			</a>
		{/each}
	</div>

	<section class="admin-section">
		<div class="admin-section-head">
			<div>
				<p class="eyebrow">Pipeline</p>
				<h2 class="admin-section-title">Suivi des candidatures</h2>
			</div>
			<a href="/admin/candidatures" class="admin-link">Toutes les candidatures <RiArrowRightLine class="h-3.5 w-3.5" /></a>
		</div>
		<div class="mt-5 border-t border-rule">
			{#each Object.entries(statusLabels) as [key, label]}
				{@const count = data.counts[key] ?? 0}
				{@const width = data.total ? Math.round((count / data.total) * 100) : 0}
				<a href={'/admin/candidatures?statut=' + key} class="pipeline-row grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-4 border-b border-rule-soft py-3.5 text-sm">
					<Badge variant="outline" class="status-badge tag-{key}">{label}</Badge>
					<span class="pipeline-track tag-{key}"><span class="pipeline-fill" style:width={width + '%'}></span></span>
					<span class="text-right font-bold tabular-nums text-ink">{count}<span class="ml-1 text-[11px] font-semibold text-ink-subtle">{width}%</span></span>
				</a>
			{/each}
		</div>
	</section>

	<div class="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
		<section class="min-w-0">
			<div class="admin-section-head">
				<h2 class="admin-section-title">Dernières candidatures</h2>
				<a href="/admin/candidatures" class="admin-link">Tout voir <RiArrowRightLine class="h-3.5 w-3.5" /></a>
			</div>
			<div class="admin-table-wrap mt-4">
				<Table class="admin-table min-w-[620px] text-left">
					<thead>
						<tr class="border-b border-rule">
							<th class="py-3 pr-4">Candidat</th><th class="py-3 pr-4">Poste</th><th class="py-3 pr-4">Reçue</th><th class="py-3">Statut</th>
						</tr>
					</thead>
					<tbody>
						{#each data.applications as application (application.id)}
							<tr class="border-b border-rule-soft last:border-0">
								<td class="py-3.5 pr-4">
									<a class="flex items-center gap-3 font-bold text-ink underline decoration-1 underline-offset-4" href={'/admin/' + application.id}>
										<Avatar class="h-8 w-8 border border-rule" aria-hidden="true">
											<AvatarFallback class="bg-wash text-[11px] font-bold text-ink">{initials(application.prenom, application.nom)}</AvatarFallback>
										</Avatar>
										{application.prenom} {application.nom}
									</a>
									<p class="pl-11 pt-0.5 font-mono text-[11px] text-ink-subtle">{application.reference}</p>
								</td>
								<td class="py-3.5 pr-4 text-ink-muted">{application.poste}</td>
								<td class="py-3.5 pr-4 whitespace-nowrap text-ink-muted">{new Date(application.createdAt).toLocaleDateString('fr-FR')}</td>
								<td class="py-3.5"><Badge variant="outline" class="status-badge tag-{application.status}">{statusLabels[application.status] ?? application.status}</Badge></td>
							</tr>
						{:else}
							<tr><td colspan="4" class="admin-empty">Aucune candidature.</td></tr>
						{/each}
					</tbody>
				</Table>
			</div>
		</section>

		<div class="space-y-10">
			<section>
				<div class="admin-section-head">
					<h2 class="admin-section-title">Postes</h2>
					<a href="/admin/postes" class="admin-link">Gérer <RiArrowRightLine class="h-3.5 w-3.5" /></a>
				</div>
				<div class="mt-4 border-t border-rule">
					{#each data.postes.slice(0, 4) as poste}
						<div class="admin-row">
							<div class="min-w-0">
								<a href={'/admin/postes/' + poste.id} class="admin-link truncate">{poste.titre}</a>
								<p class="mt-0.5 text-xs text-ink-subtle">{poste.ville || 'Tunis'} · {poste.contrat}</p>
							</div>
							<span class="shrink-0 text-xs font-semibold text-ink-muted">{poste.statut === 'ouvert' ? 'Ouvert' : 'Fermé'}</span>
						</div>
					{:else}
						<p class="py-4 text-sm text-ink-subtle">Aucun poste.</p>
					{/each}
				</div>
			</section>

			<section>
				<div class="admin-section-head">
					<h2 class="admin-section-title">Derniers messages</h2>
					<a href="/admin/messages" class="admin-link">Boîte de réception <RiArrowRightLine class="h-3.5 w-3.5" /></a>
				</div>
				<div class="mt-4 border-t border-rule">
					{#each data.messages as message}
						<a href="/admin/messages" class="admin-row transition-colors hover:bg-wash">
							<span class="flex min-w-0 items-center gap-2 font-semibold text-ink">
								{#if !message.lu}<span class="h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true"></span>{/if}
								<span class="truncate">{message.nom} · {message.sujet}</span>
							</span>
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
