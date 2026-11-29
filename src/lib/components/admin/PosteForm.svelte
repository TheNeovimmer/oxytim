<script lang="ts">
	import { currencyUnit, type Currency } from '#lib/currency.ts';
	import { contrats } from '#lib/poste-options.ts';

	type Poste = {
		titre: string;
		contrat: string;
		salaireMin: number | null;
		salaireMax: number | null;
		ville: string;
		description: string;
		missions: string | null;
		profil: string | null;
		statut: string;
	};

	type Props = {
		poste?: Poste;
		currency: Currency;
		form?: { error?: string; values?: Record<string, string> } | null;
	};

	let { poste, currency, form }: Props = $props();

	function value(key: string): string {
		const saved = form?.values?.[key];
		if (saved !== undefined) return saved;
		const original = poste?.[key as keyof Poste];
		return original === null || original === undefined ? '' : String(original);
	}
</script>

<form method="POST" class="admin-panel max-w-3xl space-y-6 p-6">
	{#if form?.error}<p class="notice notice-error" role="alert">{form.error}</p>{/if}

	<div class="grid gap-6 sm:grid-cols-2">
		<div class="field sm:col-span-2">
			<label for="titre">Titre du poste *</label>
			<input id="titre" name="titre" value={value('titre')} required />
		</div>
		<div class="field">
			<label for="contrat">Type de contrat *</label>
			<select id="contrat" name="contrat" value={value('contrat') || contrats[0]}>
				{#each contrats as contrat}<option value={contrat}>{contrat}</option>{/each}
			</select>
		</div>
		<div class="field">
			<label for="ville">Ville</label>
			<input id="ville" name="ville" value={value('ville') || 'Tunis'} />
		</div>
		<div class="field">
			<label for="salaireMin">Salaire minimum ({currencyUnit(currency)}/mois)</label>
			<input id="salaireMin" name="salaireMin" type="number" min="0" value={value('salaireMin')} />
		</div>
		<div class="field">
			<label for="salaireMax">Salaire maximum ({currencyUnit(currency)}/mois)</label>
			<input id="salaireMax" name="salaireMax" type="number" min="0" value={value('salaireMax')} />
		</div>
		<div class="field sm:col-span-2">
			<label for="statut">Visibilité</label>
			<select id="statut" name="statut" value={value('statut') || 'ouvert'}>
				<option value="ouvert">Ouvert — visible sur le site</option>
				<option value="ferme">Fermé — masqué du site</option>
			</select>
		</div>
	</div>

	<div class="field">
		<label for="description">Description *</label>
		<textarea id="description" name="description" rows="3" required>{value('description')}</textarea>
	</div>
	<div class="field">
		<label for="missions">Missions <span class="font-normal text-ink-subtle">(une par ligne)</span></label>
		<textarea id="missions" name="missions" rows="5">{value('missions')}</textarea>
	</div>
	<div class="field">
		<label for="profil">Profil recherché</label>
		<textarea id="profil" name="profil" rows="4">{value('profil')}</textarea>
	</div>

	<div class="flex flex-wrap items-center gap-3 border-t border-rule pt-6">
		<button type="submit" class="action">Enregistrer le poste</button>
		<a href="/admin/postes" class="action-quiet">Annuler</a>
	</div>
</form>
