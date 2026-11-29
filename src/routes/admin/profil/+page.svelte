<script lang="ts">
	import { Alert, AlertDescription } from '#lib/components/ui/alert/index.ts';
	import { Avatar, AvatarFallback, AvatarImage } from '#lib/components/ui/avatar/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#lib/components/ui/card/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();
	let fileName = $state('');

	const initials = $derived((data.profile.name || 'Admin').trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase());
</script>

<svelte:head>
	<title>Profil — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<p class="eyebrow">Compte</p>
			<h1 class="section-title mt-5">Profil recruteur</h1>
			<p class="lede mt-3 text-base">Votre nom et votre photo apparaissent sur le site public.</p>
		</div>
	</div>

	<div class="mt-8 max-w-2xl">
		{#if form?.error}
			<Alert variant="destructive" class="mb-6 rounded-none border-destructive/40">
				<AlertDescription>{form.error}</AlertDescription>
			</Alert>
		{:else if form?.saved}
			<Alert class="mb-6 rounded-none">
				<AlertDescription>Profil enregistré.</AlertDescription>
			</Alert>
		{/if}

		<Card class="admin-panel gap-0 rounded-none border-0 py-0 shadow-none ring-0">
			<CardHeader class="border-b border-rule px-6 py-5">
				<CardTitle class="text-lg tracking-tight">Informations publiques</CardTitle>
				<CardDescription>Modifiez le nom affiché aux candidats et remplacez votre photo.</CardDescription>
			</CardHeader>
			<CardContent class="p-6">
				<form method="POST" enctype="multipart/form-data" class="space-y-6">
					<div class="flex items-center gap-5 border-b border-rule pb-6">
						<Avatar class="h-20 w-20 border border-rule">
							<AvatarImage src="/api/avatar" alt="Votre photo" />
							<AvatarFallback class="bg-wash text-lg font-bold text-ink">{initials}</AvatarFallback>
						</Avatar>
						<div>
							<p class="text-sm font-semibold text-ink">Photo de profil</p>
							<p class="mt-1 text-xs leading-5 text-ink-subtle">PNG, JPEG, WebP ou GIF · 512 Ko maximum.</p>
							{#if fileName}<p class="mt-1 text-xs font-semibold text-ink">{fileName}</p>{/if}
						</div>
					</div>

					<div class="field">
						<Label for="name">Nom affiché</Label>
						<Input id="name" name="name" value={data.profile.name} class="h-11 border-field bg-surface" required maxlength={80} minlength={2} />
					</div>

					<div class="field">
						<Label for="avatar">Nouvelle photo</Label>
						<Input id="avatar" name="avatar" type="file" accept="image/png,image/jpeg,image/webp,image/gif" class="h-auto border-field bg-surface py-2 text-xs" onchange={(event) => (fileName = event.currentTarget.files?.[0]?.name ?? '')} />
					</div>

					{#if data.profile.hasImage}
						<label class="flex items-center gap-2 text-sm text-ink">
							<input type="checkbox" name="removeAvatar" class="h-4 w-4 accent-brand" /> Retirer la photo actuelle
						</label>
					{/if}

					<Separator class="bg-rule" />
					<p class="text-xs leading-6 text-ink-subtle">Adresse de connexion : {data.profile.email} — elle reste privée.</p>
					<Button type="submit" class="rounded-none bg-brand px-5 text-white hover:bg-brand-hover">Enregistrer le profil</Button>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
