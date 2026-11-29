<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
	let selectedIds = $state<string[]>([]);
</script>

<svelte:head>
	<title>Messages — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<p class="eyebrow">Boîte de réception</p>
			<h1 class="section-title mt-5">Messages</h1>
			<p class="lede mt-3 text-base">{data.unread} message{data.unread > 1 ? 's' : ''} non lu{data.unread > 1 ? 's' : ''} sur {data.messages.length} reçu{data.messages.length > 1 ? 's' : ''}.</p>
		</div>
	</div>

	{#if form?.error}<p class="notice notice-error mt-6" role="alert">{form.error}</p>{/if}

	<form id="messages-bulk" method="POST" class="admin-toolbar mt-7">
		<input type="checkbox" aria-label="Tout sélectionner" class="h-4 w-4 accent-brand" checked={data.messages.length > 0 && selectedIds.length === data.messages.length} onchange={(event) => selectedIds = event.currentTarget.checked ? data.messages.map((item) => item.id) : []} />
		<span class="text-xs font-bold text-ink">{selectedIds.length} sélectionné{selectedIds.length > 1 ? 's' : ''}</span>
		<Button type="submit" formaction="?/bulkRead" variant="outline" size="sm" class="border-field bg-surface text-ink hover:bg-wash">Marquer comme lus</Button>
		<Button type="submit" formaction="?/bulkDelete" variant="outline" size="sm" class="border-danger/50 bg-surface text-danger hover:bg-danger-bg" onclick={(event) => { if (!confirm(`Supprimer ${selectedIds.length} message(s) ?`)) event.preventDefault(); }}>Supprimer</Button>
	</form>

	<div class="mt-5 space-y-4">
		{#each data.messages as message (message.id)}
			<article class="admin-panel border-l-[3px] {message.lu ? 'border-l-rule' : 'border-l-brand'}">
				<div class="p-6">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div class="flex items-start gap-3">
							<input type="checkbox" name="id" value={message.id} form="messages-bulk" bind:group={selectedIds} aria-label={'Sélectionner le message de ' + message.nom} class="mt-1 h-4 w-4 accent-brand" />
							<div>
								<p class="admin-meta">{message.nom} · {message.email}</p>
								<h2 class="mt-2 text-lg font-bold tracking-tight text-ink">{message.sujet}</h2>
								<p class="mt-1 text-xs text-ink-subtle">{new Date(message.createdAt).toLocaleString('fr-FR')}</p>
							</div>
						</div>
						<Badge variant="outline" class="status-badge tag-{message.lu ? 'refusee' : 'nouvelle'}">{message.lu ? 'Lu' : 'Non lu'}</Badge>
					</div>
					<Separator class="my-4 bg-rule" />
					<details class="text-sm">
						<summary class="admin-link cursor-pointer">Lire le message</summary>
						<p class="mt-3 whitespace-pre-wrap leading-7 text-ink-muted">{message.message}</p>
					</details>
					<div class="mt-5 flex flex-wrap gap-3 border-t border-rule pt-4">
						{#if !message.lu}
							<form method="POST" action="?/markRead">
								<input type="hidden" name="id" value={message.id} />
								<Button type="submit" variant="link" size="sm" class="admin-link h-auto p-0">Marquer comme lu</Button>
							</form>
						{/if}
						<form method="POST" action="?/delete" onsubmit={(event) => { if (!confirm('Supprimer ce message ?')) event.preventDefault(); }}>
							<input type="hidden" name="id" value={message.id} />
							<Button type="submit" variant="link" size="sm" class="admin-link admin-link-danger h-auto p-0">Supprimer</Button>
						</form>
					</div>
				</div>
			</article>
		{:else}
			<div class="admin-panel admin-empty">Aucun message pour le moment.</div>
		{/each}
	</div>
</div>
