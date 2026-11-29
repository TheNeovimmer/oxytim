<script lang="ts">
	import { salaryLabel } from '#lib/currency.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const etapes = [
		{ n: '01', title: 'Candidature', text: 'Remplissez le formulaire en quelques minutes et joignez votre CV.' },
		{ n: '02', title: 'Étude', text: 'Notre équipe recrutement étudie votre profil sous 5 jours ouvrés.' },
		{ n: '03', title: 'Entretien', text: 'Un échange de 45 minutes avec le manager opérationnel.' },
		{ n: '04', title: 'Intégration', text: 'Un parcours d’onboarding encadré dès la signature.' }
	];

	const atouts = [
		{ n: '01', title: 'Écoute active', text: 'Chaque appel est une relation, pas un ticket.' },
		{ n: '02', title: 'Évolution interne', text: 'Conseiller, puis superviseur : le parcours se construit ici.' },
		{ n: '03', title: 'Mutuelle & assurance', text: 'Des métiers concrets, au service des assurés.' }
	];
</script>

<svelte:head>
	<title>Oxytim — Recrutement centre d'appel</title>
	<meta name="description" content="Rejoignez Oxytim : conseillers clientèle santé, courtage assurance et superviseurs." />
</svelte:head>

<section class="bg-[#0b1f3a] text-white">
	<div class="site-shell grid gap-14 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-28">
		<div>
			<p class="eyebrow on-dark">Nous recrutons</p>
			<h1 class="display mt-7">Donnez du sens à chaque conversation.</h1>
			<p class="mt-7 max-w-xl text-lg leading-8 text-white/65">Rejoignez une équipe qui accompagne les assurés au quotidien. Mutuelle santé, courtage, management : trouvez le poste qui vous ressemble.</p>
			<div class="mt-10 flex flex-wrap items-center gap-6">
				<a href="/candidature" class="inline-flex items-center gap-3 bg-brand px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover">Déposer ma candidature <span aria-hidden="true">→</span></a>
				<a href="#postes" class="inline-flex border-b border-white/40 pb-1 text-sm font-semibold text-white transition-colors hover:border-white">Voir les postes</a>
			</div>
			<dl class="mt-14 grid max-w-lg grid-cols-2 gap-8 border-t border-white/15 pt-7">
				<div><dt class="text-2xl font-bold tracking-tight">03</dt><dd class="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">Postes ouverts</dd></div>
				<div><dt class="text-2xl font-bold tracking-tight">5 j</dt><dd class="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">Délai de réponse</dd></div>
			</dl>
		</div>

		<aside class="border-t-2 border-[#d2631d] bg-[#122b4b] p-8 lg:p-10">
			<p class="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Oxytim · Centre d'appel</p>
			<h2 class="mt-3 text-2xl font-bold tracking-tight">Un métier de relation, pas de script.</h2>
			<div class="mt-9 divide-y divide-white/10">
				{#each atouts as atout}
					<div class="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
						<span class="font-mono text-xs text-[#e39150]">{atout.n}</span>
						<div>
							<p class="font-semibold">{atout.title}</p>
							<p class="mt-1 text-sm leading-6 text-white/60">{atout.text}</p>
						</div>
					</div>
				{/each}
			</div>
		</aside>
	</div>
</section>

<section id="postes" class="site-shell py-20 lg:py-28">
	<div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
		<div>
			<p class="eyebrow">Opportunités</p>
			<h2 class="section-title mt-5">Les postes à pourvoir</h2>
			<p class="lede mt-5">Trois métiers, une même exigence : prendre soin de nos assurés.</p>
		</div>
		<div class="border-t border-rule">
			{#each data.postes as poste, index}
				<article class="group grid gap-4 border-b border-rule py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-start">
					<span class="font-mono text-xs text-brand-text">{String(index + 1).padStart(2, '0')}</span>
					<div>
						<h3 class="text-xl font-bold tracking-tight text-ink">{poste.titre}</h3>
						<p class="mt-2 max-w-lg leading-7 text-ink-muted">{poste.description}</p>
					</div>
					<div class="flex flex-col items-start gap-3 sm:items-end">
						<p class="text-xs font-semibold uppercase tracking-wider text-ink-subtle">{poste.contrat} · {salaryLabel(poste.salaireMin, poste.salaireMax, data.currency)} · {poste.ville}</p>
						<a href={'/candidature?poste=' + poste.id} class="inline-link">Postuler <span aria-hidden="true">→</span></a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section id="processus" class="border-y border-rule bg-wash">
	<div class="site-shell py-20">
		<div class="flex flex-wrap items-end justify-between gap-6">
			<h2 class="section-title">Un processus simple et transparent</h2>
			<p class="max-w-sm text-sm leading-6 text-ink-muted">De la candidature à l’intégration, quatre étapes et un interlocuteur identifié.</p>
		</div>
		<div class="mt-12 grid gap-8 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each etapes as etape}
				<div>
					<span class="font-mono text-xs text-brand-text">{etape.n}</span>
					<h3 class="mt-4 text-base font-bold text-ink">{etape.title}</h3>
					<p class="mt-2 text-sm leading-6 text-ink-muted">{etape.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="site-shell py-20">
	<div class="flex flex-wrap items-end justify-between gap-8 border-t-2 border-ink pt-10">
		<div>
			<h2 class="section-title">Prêt à nous rejoindre ?</h2>
			<p class="lede mt-4">Votre candidature ne prend que quelques minutes. Nous vous répondons sous 5 jours ouvrés.</p>
		</div>
		<a href="/candidature" class="inline-flex items-center gap-3 bg-[#0b1f3a] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#142f52]">Remplir le formulaire <span aria-hidden="true">→</span></a>
	</div>
</section>
