<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent } from '#lib/components/ui/card/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
	let selectedIds = $state<string[]>([]);
</script>

<svelte:head>
	<title>Messages — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<p class="eyebrow">Administration</p>
	<h1 class="section-title mt-5">Messages</h1>
	<p class="lede mt-3 text-base">{data.unread} message{data.unread > 1 ? 's' : ''} non lu{data.unread > 1 ? 's' : ''}.</p>

	{#if form?.error}<p class="notice notice-error mt-6" role="alert">{form.error}</p>{/if}

	<form id="messages-bulk" method="POST" class="mt-8 flex flex-wrap items-center gap-3 border border-rule bg-wash px-4 py-3">
		<input type="checkbox" aria-label="Tout sélectionner" class="h-4 w-4 accent-brand" checked={data.messages.length > 0 && selectedIds.length === data.messages.length} onchange={(event) => selectedIds = event.currentTarget.checked ? data.messages.map((item) => item.id) : []} />
		<span class="text-xs font-semibold text-ink">{selectedIds.length} sélectionné{selectedIds.length > 1 ? 's' : ''}</span>
		<Button type="submit" formaction="?/bulkRead" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Marquer comme lus</Button>
		<Button type="submit" formaction="?/bulkDelete" variant="outline" size="sm" class="border-danger/50 bg-surface text-danger hover:bg-danger-bg" onclick={(event) => { if (!confirm(`Supprimer ${selectedIds.length} message(s) ?`)) event.preventDefault(); }}>Supprimer</Button>
	</form>

	<div class="mt-4 space-y-4">
		{#each data.messages as message (message.id)}
			<Card class="gap-0 rounded-none border border-rule bg-surface py-0 shadow-none ring-0">
				<CardContent class="p-6">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div class="flex items-start gap-3">
							<input type="checkbox" name="id" value={message.id} form="messages-bulk" bind:group={selectedIds} aria-label={'Sélectionner le message de ' + message.nom} class="mt-1 h-4 w-4 accent-brand" />
							<div>
								<p class="text-xs font-bold uppercase tracking-[0.12em] text-ink-subtle">{message.nom} · {message.email}</p>
								<h2 class="mt-2 text-lg font-bold tracking-tight text-ink">{message.sujet}</h2>
								<p class="mt-1 text-xs text-ink-subtle">{new Date(message.createdAt).toLocaleString('fr-FR')}</p>
							</div>
						</div>
						<Badge variant="outline" class="status-badge tag-{message.lu ? 'refusee' : 'nouvelle'}">{message.lu ? 'Lu' : 'Non lu'}</Badge>
					</div>
					<Separator class="my-4 bg-rule" />
					<details class="text-sm">
						<summary class="cursor-pointer font-semibold text-ink">Lire le message</summary>
						<p class="mt-3 whitespace-pre-wrap leading-7 text-ink-muted">{message.message}</p>
					</details>
					<div class="mt-5 flex flex-wrap gap-3 border-t border-rule pt-4">
						{#if !message.lu}
							<form method="POST" action="?/markRead">
								<input type="hidden" name="id" value={message.id} />
								<Button type="submit" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-ink underline decoration-1 underline-offset-4">Marquer comme lu</Button>
							</form>
						{/if}
						<form method="POST" action="?/delete" onsubmit={(event) => { if (!confirm('Supprimer ce message ?')) event.preventDefault(); }}>
							<input type="hidden" name="id" value={message.id} />
							<Button type="submit" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-danger underline decoration-1 underline-offset-4">Supprimer</Button>
						</form>
					</div>
				</CardContent>
			</Card>
		{:else}
			<Card class="gap-0 rounded-none border border-rule bg-surface py-0 shadow-none ring-0">
				<CardContent class="p-6 text-sm text-ink-subtle">Aucun message pour le moment.</CardContent>
			</Card>
		{/each}
	</div>
</div>
