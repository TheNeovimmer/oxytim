<script lang="ts">
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-rule bg-canvas">
	<div class="site-shell flex flex-wrap items-end justify-between gap-10 py-12">
		<div class="max-w-md">
			<img src="/logo.png" alt="Oxytim" class="h-9 w-auto" />
			<p class="mt-4 text-sm leading-6 text-ink-muted">Recrutement de conseillers clientèle pour la mutuelle santé et le courtage d’assurance.</p>
		</div>
		<nav class="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink" aria-label="Pied de page">
			<a class="underline decoration-1 underline-offset-4 hover:text-brand-text" href="/">Accueil</a>
			<a class="underline decoration-1 underline-offset-4 hover:text-brand-text" href="/candidature">Candidature</a>
			<a class="underline decoration-1 underline-offset-4 hover:text-brand-text" href="/contact">Contact</a>
			<a class="underline decoration-1 underline-offset-4 hover:text-brand-text" href="/admin">Espace recruteur</a>
		</nav>
	</div>
	<div class="site-shell border-t border-rule py-5 text-xs text-ink-subtle">© {year} Oxytim — Tous droits réservés.</div>
</footer>
