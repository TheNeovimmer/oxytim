<script lang="ts">
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Contact — Oxytim Recrutement</title>
</svelte:head>

<div class="site-shell py-16 lg:py-24">
	<div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
		<div>
			<p class="eyebrow">Contact</p>
			<h1 class="display display-sm mt-5">Une question sur une candidature ?</h1>
			<p class="lede mt-5">Notre équipe recrutement vous répond sous 5 jours ouvrés. Pour un suivi de candidature, indiquez la référence reçue lors de l’envoi.</p>

			<dl class="mt-10 border-t border-rule">
				<div class="grid gap-1 border-b border-rule py-5 sm:grid-cols-[7rem_1fr]">
					<dt class="text-xs font-bold uppercase tracking-[0.14em] text-ink-subtle">E-mail</dt>
					<dd class="text-sm font-semibold text-ink"><a href="mailto:recrutement@oxytim.com" class="underline decoration-1 underline-offset-4">recrutement@oxytim.com</a></dd>
				</div>
				<div class="grid gap-1 border-b border-rule py-5 sm:grid-cols-[7rem_1fr]">
					<dt class="text-xs font-bold uppercase tracking-[0.14em] text-ink-subtle">Horaires</dt>
					<dd class="text-sm font-semibold text-ink">Lundi – Vendredi, 9h – 18h</dd>
				</div>
			</dl>
		</div>

		<div class="panel">
			<h2 class="text-xl font-bold tracking-tight text-ink">Envoyer un message</h2>
			{#if form?.success}
				<div class="notice notice-ok mt-6">Merci, votre message a bien été transmis à notre équipe.</div>
			{:else}
				{#if form?.error}
					<div class="notice notice-error mt-6">{form.error}</div>
				{/if}
				<form method="POST" class="mt-6 space-y-5">
					<div class="field">
						<label for="nom">Nom *</label>
						<input id="nom" name="nom" required autocomplete="family-name" />
					</div>
					<div class="field">
						<label for="email">E-mail *</label>
						<input id="email" name="email" type="email" required autocomplete="email" />
					</div>
					<div class="field">
						<label for="sujet">Sujet *</label>
						<input id="sujet" name="sujet" required />
					</div>
					<div class="field">
						<label for="message">Message *</label>
						<textarea id="message" name="message" rows="6" required></textarea>
					</div>
					<button type="submit" class="action">Envoyer le message <span aria-hidden="true">→</span></button>
				</form>
			{/if}
		</div>
	</div>
</div>
