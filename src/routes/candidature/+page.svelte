<script lang="ts">
	import { untrack } from 'svelte';
	import { currencyUnit } from '#lib/currency.ts';
	import type { ActionData, PageProps } from './$types';

	let { data, form }: PageProps & { form: ActionData } = $props();

	let step = $state(1);
	let errors = $state<Record<string, string>>({});
	let competences = $state<string[]>([]);
	let cvFiles: FileList | undefined = $state();

	const villes = ['Tunis', 'Ariana', 'Ben Arous', 'Sfax', 'Sousse', 'Autre'];
	const competencesOptions = ['Écoute active', 'Vente', 'Négociation', 'CRM', 'Gestion du temps', 'Sens du détail'];
	const etapes = ['Vos informations', 'Votre projet', 'Documents'];

	let selectedPoste = $state(untrack(() => data.selectedPosteId || data.postes[0]?.id || 'autre'));
	let posteAutre = $state('');
	let selectedVille = $state(villes[0]);
	let etatCivil = $state('celibataire');
	let consentement = $state(false);
	let nom = $state('');
	let prenom = $state('');
	let telephone = $state('');
	let email = $state('');

	function validate(current: number): boolean {
		errors = {};
		if (current === 1) {
			if (!nom.trim()) errors.nom = 'Le nom est obligatoire';
			if (!prenom.trim()) errors.prenom = 'Le prénom est obligatoire';
			if (!telephone.trim()) errors.telephone = 'Le téléphone est obligatoire';
			if (!email.trim()) errors.email = 'L’e-mail est obligatoire';
		}
		if (current === 2) {
			if (!selectedPoste) errors.poste = 'Choisissez un poste';
			if (selectedPoste === 'autre' && !posteAutre.trim()) errors.posteAutre = 'Précisez le poste souhaité';
			if (competences.length === 0) errors.competences = 'Sélectionnez au moins une compétence';
		}
		if (current === 3) {
			if (!cvFiles?.length) errors.cv = 'Le CV est obligatoire';
			if (!consentement) errors.consentement = 'Votre consentement est requis';
		}
		return Object.keys(errors).length === 0;
	}

	function next() {
		if (validate(step)) step += 1;
	}

	function previous() {
		step -= 1;
		errors = {};
	}
</script>

<svelte:head>
	<title>Déposer une candidature — Oxytim</title>
</svelte:head>

<div class="site-shell py-14 lg:py-20">
	<div class="max-w-3xl">
		<p class="eyebrow">Candidature</p>
		<h1 class="display mt-5">Rejoignez l’équipe Oxytim</h1>
		<p class="lede mt-5">Trois étapes, une dizaine de minutes, et votre profil entre dans notre vivier.</p>
	</div>

	{#if form?.success}
		<div class="notice notice-ok mt-10 max-w-2xl p-6">
			<h2 class="text-2xl font-bold tracking-tight text-ink">Candidature envoyée !</h2>
			<p class="mt-2 text-sm">Merci {prenom || ''}. Votre dossier a bien été enregistré.</p>
			<p class="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">Référence de suivi</p>
			<p class="mt-1 font-mono text-xl font-bold text-ink">{form.reference}</p>
			<a href="/" class="inline-link mt-6">Retour à l’accueil</a>
		</div>
	{:else}
		<div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-4">
			<p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-subtle">Étape {step} sur 3 · {etapes[step - 1]}</p>
			<div class="flex gap-1.5" aria-hidden="true">
				{#each [1, 2, 3] as index}
					<span class="h-1 w-10 {step >= index ? 'bg-brand' : 'bg-rule'}"></span>
				{/each}
			</div>
		</div>

		{#if form?.error}
			<div class="notice notice-error mt-6">{form.error}</div>
		{/if}

		<form method="POST" enctype="multipart/form-data" class="mt-8">
			<div class="panel">
				<h2 class="text-xl font-bold tracking-tight text-ink">{step === 1 ? 'Vos informations' : step === 2 ? 'Votre projet professionnel' : 'Documents et consentement'}</h2>

				<div class="mt-7 space-y-6">
					<div class={step !== 1 ? 'hidden' : ''}>
						<div class="grid gap-6 sm:grid-cols-2">
							<div class="field">
								<label for="civilite">Civilité</label>
								<select id="civilite" name="civilite">
									<option value="madame">Madame</option>
									<option value="monsieur">Monsieur</option>
									<option value="autre">Autre</option>
								</select>
							</div>
							<div class="field">
								<label for="dateNaissance">Date de naissance</label>
								<input id="dateNaissance" name="dateNaissance" type="date" />
							</div>
							<div class="field">
								<label for="nom">Nom *</label>
								<input id="nom" name="nom" bind:value={nom} aria-invalid={!!errors.nom} autocomplete="family-name" />
								{#if errors.nom}<p class="field-error">{errors.nom}</p>{/if}
							</div>
							<div class="field">
								<label for="prenom">Prénom *</label>
								<input id="prenom" name="prenom" bind:value={prenom} aria-invalid={!!errors.prenom} autocomplete="given-name" />
								{#if errors.prenom}<p class="field-error">{errors.prenom}</p>{/if}
							</div>
							<div class="field">
								<label for="telephone">Téléphone *</label>
								<input id="telephone" name="telephone" type="tel" placeholder="+216 24 123 456" bind:value={telephone} aria-invalid={!!errors.telephone} autocomplete="tel" />
								{#if errors.telephone}<p class="field-error">{errors.telephone}</p>{/if}
							</div>
							<div class="field">
								<label for="email">E-mail *</label>
								<input id="email" name="email" type="email" placeholder="prenom.nom@exemple.com" bind:value={email} aria-invalid={!!errors.email} autocomplete="email" />
								{#if errors.email}<p class="field-error">{errors.email}</p>{/if}
							</div>
							<div class="field">
								<label for="lieuNaissance">Lieu de naissance</label>
								<input id="lieuNaissance" name="lieuNaissance" />
							</div>
							<div class="field">
								<label for="nationalite">Nationalité</label>
								<input id="nationalite" name="nationalite" />
							</div>
							<div class="field">
								<label for="etatCivil">État civil</label>
								<select id="etatCivil" name="etatCivil" bind:value={etatCivil}>
									<option value="celibataire">Célibataire</option>
									<option value="marie">Marié(e)</option>
									<option value="divorce">Divorcé(e)</option>
									<option value="veuf">Veuf / Veuve</option>
								</select>
							</div>
							{#if etatCivil === 'marie'}
								<div class="field">
									<label for="nbEnfants">Nombre d’enfants</label>
									<input id="nbEnfants" name="nbEnfants" type="number" min="0" />
								</div>
							{/if}
							<div class="field sm:col-span-2">
								<label for="adresse">Adresse</label>
								<input id="adresse" name="adresse" autocomplete="street-address" />
							</div>
							<div class="field">
								<label for="ville">Ville</label>
								<select id="ville" name="ville" bind:value={selectedVille}>
									{#each villes as ville}<option value={ville}>{ville}</option>{/each}
								</select>
							</div>
							{#if selectedVille === 'Autre'}
								<div class="field">
									<label for="villeAutre">Précisez votre ville</label>
									<input id="villeAutre" name="villeAutre" />
								</div>
							{/if}
							<div class="field">
								<label for="codePostal">Code postal</label>
								<input id="codePostal" name="codePostal" />
							</div>
						</div>
					</div>

					<div class={step !== 2 ? 'hidden' : ''}>
						<div class="space-y-6">
							<div class="field">
								<label for="poste">Poste souhaité *</label>
								<select id="poste" name="posteId" bind:value={selectedPoste}>
									{#each data.postes as poste}<option value={poste.id}>{poste.titre}</option>{/each}
									<option value="autre">Autre</option>
								</select>
								{#if errors.poste}<p class="field-error">{errors.poste}</p>{/if}
							</div>
							{#if selectedPoste === 'autre'}
								<div class="field">
									<label for="posteAutre">Précisez le poste *</label>
									<input id="posteAutre" name="posteAutre" bind:value={posteAutre} aria-invalid={!!errors.posteAutre} />
									{#if errors.posteAutre}<p class="field-error">{errors.posteAutre}</p>{/if}
								</div>
							{/if}
							<div class="field">
								<label for="experience">Expérience professionnelle</label>
								<textarea id="experience" name="experience" rows="4" placeholder="Décrivez vos expériences et vos résultats."></textarea>
							</div>
							<div class="grid gap-6 sm:grid-cols-2">
								<div class="field">
									<label for="disponibilite">Disponibilité</label>
									<select id="disponibilite" name="disponibilite">
										<option value="immediate">Immédiate</option>
										<option value="1-mois">1 mois</option>
										<option value="2-mois">2 mois et plus</option>
									</select>
								</div>
								<div class="field">
									<label for="pretention">Prétention salariale</label>
									<input id="pretention" name="pretention" placeholder={`ex. 2500 ${currencyUnit(data.currency)}`} />
								</div>
							</div>
							<fieldset>
								<legend class="mb-3 text-sm font-semibold text-ink">Compétences *</legend>
								<div class="grid gap-3 sm:grid-cols-3">
									{#each competencesOptions as option}
										<label class="flex items-center gap-2 text-sm text-ink-muted">
											<input type="checkbox" name="competences" value={option} bind:group={competences} />
											{option}
										</label>
									{/each}
								</div>
								{#if errors.competences}<p class="field-error mt-2">{errors.competences}</p>{/if}
							</fieldset>
						</div>
					</div>

					<div class={step !== 3 ? 'hidden' : ''}>
						<div class="space-y-6">
							<div class="field">
								<label for="cv">CV (PDF, DOC, DOCX — 5 Mo max) *</label>
								<input id="cv" name="cv" type="file" accept=".pdf,.doc,.docx" bind:files={cvFiles} aria-invalid={!!errors.cv} />
								{#if errors.cv}<p class="field-error">{errors.cv}</p>{/if}
							</div>
							<div class="field">
								<label for="motivation">Lettre de motivation / message</label>
								<textarea id="motivation" name="motivation" rows="6" placeholder="Pourquoi souhaitez-vous rejoindre Oxytim ?"></textarea>
							</div>
							<div>
								<label class="flex items-start gap-3 text-sm leading-6 text-ink-muted">
									<input type="checkbox" name="consentement" bind:checked={consentement} class="mt-1" />
									<span>J’accepte que mes données soient traitées pour l’étude de ma candidature, conformément à la politique de confidentialité. *</span>
								</label>
								{#if errors.consentement}<p class="field-error mt-2">{errors.consentement}</p>{/if}
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="mt-6 flex flex-wrap items-center justify-between gap-4">
				{#if step > 1}
					<button type="button" class="action-quiet" onclick={previous}>Précédent</button>
				{:else}
					<a href="/" class="inline-link">← Retour</a>
				{/if}
				{#if step < 3}
					<button type="button" class="action" onclick={next}>Continuer <span aria-hidden="true">→</span></button>
				{:else}
					<button type="submit" class="action">Envoyer ma candidature</button>
				{/if}
			</div>
		</form>
	{/if}
</div>
