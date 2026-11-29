<script lang="ts">
	import { goto } from '$app/navigation';
	import { Alert, AlertDescription } from '#lib/components/ui/alert/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent } from '#lib/components/ui/card/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { authClient } from '#lib/auth-client.ts';
	import { RiArrowRightLine } from 'remixicon-svelte';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function submit() {
		loading = true;
		error = '';
		const result = await authClient.signIn.email({ email, password });
		loading = false;
		if (result.error) {
			error = result.error.message ?? 'Identifiants invalides.';
			return;
		}
		await goto('/admin');
	}
</script>

<svelte:head>
	<title>Connexion — Espace recruteur Oxytim</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-canvas px-5 py-16">
	<div class="w-full max-w-md">
		<div class="mb-8 flex items-center justify-between gap-4">
			<img src="/logo.png" alt="Oxytim" class="h-10 w-auto" />
			<a href="/" class="admin-link text-xs">Voir le site <RiArrowRightLine class="h-3.5 w-3.5" /></a>
		</div>

		<Card class="admin-panel gap-0 rounded-none border-0 py-0 shadow-none ring-0">
			<div class="border-b border-rule bg-navy px-6 py-6 text-white">
				<p class="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">Espace recruteur</p>
				<h1 class="mt-2 text-2xl font-bold tracking-tight">Connexion</h1>
				<p class="mt-2 text-sm text-white/70">Consultez et pilotez les candidatures Oxytim.</p>
			</div>
			<CardContent class="p-6">
				<form class="space-y-5" onsubmit={(event) => { event.preventDefault(); submit(); }}>
					<div class="field">
						<Label for="email">E-mail</Label>
						<Input id="email" name="email" type="email" bind:value={email} autocomplete="username" class="h-11 border-field bg-surface" required />
					</div>
					<div class="field">
						<Label for="password">Mot de passe</Label>
						<Input id="password" name="password" type="password" bind:value={password} autocomplete="current-password" class="h-11 border-field bg-surface" required />
					</div>
					{#if error}
						<Alert variant="destructive" class="rounded-none border-destructive/40 bg-danger-bg text-danger-text">
							<AlertDescription>{error}</AlertDescription>
						</Alert>
					{/if}
					<Button type="submit" class="w-full gap-2 bg-brand text-white hover:bg-brand-hover" disabled={loading}>
						{loading ? 'Connexion…' : 'Se connecter'} <RiArrowRightLine class="h-4 w-4" />
					</Button>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
