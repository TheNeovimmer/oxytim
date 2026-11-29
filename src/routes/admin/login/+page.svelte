<script lang="ts">
	import { goto } from '$app/navigation';
	import { Alert, AlertDescription } from '#lib/components/ui/alert/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent, CardHeader, CardTitle } from '#lib/components/ui/card/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { authClient } from '#lib/auth-client.ts';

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

<div class="site-shell flex justify-center py-20 lg:py-28">
	<div class="w-full max-w-md">
		<p class="eyebrow">Espace recruteur</p>
		<h1 class="display mt-5 text-3xl sm:text-4xl">Connexion</h1>
		<p class="lede mt-4 text-base">Connectez-vous pour consulter les candidatures.</p>

		<Card class="mt-8 gap-0 rounded-none border border-rule bg-surface py-0 shadow-none ring-0">
			<CardHeader class="border-b border-rule px-6 py-5">
				<CardTitle class="text-base">Accès recruteur</CardTitle>
			</CardHeader>
			<CardContent class="px-6 pb-6 pt-6">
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
					<Button type="submit" class="w-full bg-brand text-white hover:bg-brand-hover" disabled={loading}>
						{loading ? 'Connexion…' : 'Se connecter'}
					</Button>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
