<script lang="ts">
	import { untrack } from 'svelte';
	import { Alert, AlertDescription } from '#lib/components/ui/alert/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#lib/components/ui/card/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#lib/components/ui/select/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import { currencies, salaryLabel, type Currency } from '#lib/currency.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();

	let selected = $state<Currency>(untrack(() => data.currency));
	const items = currencies.map((item) => ({ value: item.code, label: item.label }));
</script>

<svelte:head>
	<title>Paramètres — Espace recruteur Oxytim</title>
</svelte:head>

<div>
	<div class="admin-head">
		<div>
			<p class="eyebrow">Configuration</p>
			<h1 class="section-title mt-5">Paramètres</h1>
			<p class="lede mt-3 text-base">Devise utilisée pour afficher les rémunérations sur le site et dans l’espace recruteur.</p>
		</div>
	</div>

	<div class="mt-8 max-w-2xl">
		{#if form?.error}
			<Alert variant="destructive" class="mb-6 rounded-none border-destructive/40">
				<AlertDescription>{form.error}</AlertDescription>
			</Alert>
		{:else if form?.saved}
			<Alert class="mb-6 rounded-none">
				<AlertDescription>Devise enregistrée : {form.currency}.</AlertDescription>
			</Alert>
		{/if}

		<Card class="admin-panel gap-0 rounded-none border-0 py-0 shadow-none ring-0">
			<CardHeader class="border-b border-rule px-6 py-5">
				<CardTitle class="text-lg tracking-tight">Devise des salaires</CardTitle>
				<CardDescription>Choisissez la devise affichée pour les fourchettes de rémunération.</CardDescription>
			</CardHeader>
			<CardContent class="p-6">
				<form method="POST" class="space-y-6">
					<div class="field">
						<Label for="devise">Devise</Label>
						<Select type="single" bind:value={selected} name="currency" items={items}>
							<SelectTrigger id="devise" class="w-full rounded-none border-field bg-surface data-[size=default]:h-11">
								<SelectValue placeholder="Choisir une devise" />
							</SelectTrigger>
							<SelectContent class="rounded-none shadow-none">
								{#each currencies as currency (currency.code)}
									<SelectItem value={currency.code} label={currency.label}>{currency.code} — {currency.label}</SelectItem>
								{/each}
							</SelectContent>
						</Select>
					</div>

					<div class="border-l-2 border-brand bg-wash px-4 py-3">
						<p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Aperçu</p>
						<p class="mt-2 text-sm font-semibold text-ink">{salaryLabel(2167, 2667, selected)}</p>
					</div>

					<Separator class="bg-rule" />
					<p class="text-xs leading-6 text-ink-subtle">Les montants sont saisis par mois et libellés dans la devise choisie. Changer la devise ne convertit pas les montants déjà enregistrés.</p>
					<Button type="submit" class="rounded-none bg-brand px-5 text-white hover:bg-brand-hover">Enregistrer la devise</Button>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
