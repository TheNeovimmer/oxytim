<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { authClient } from '#lib/auth-client.ts';
	import { Avatar, AvatarFallback, AvatarImage } from '#lib/components/ui/avatar/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const nav = [
		{ href: '/admin', label: 'Vue d’ensemble' },
		{ href: '/admin/postes', label: 'Postes' },
		{ href: '/admin/candidatures', label: 'Candidatures' },
		{ href: '/admin/messages', label: 'Messages' },
		{ href: '/admin/parametres', label: 'Paramètres' },
		{ href: '/admin/profil', label: 'Profil' }
	];

	const user = $derived(data.user);
	const initials = $derived((user?.name ?? 'Admin').trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase());
	const isLogin = $derived(page.url.pathname === '/admin/login');

	function isActive(href: string): boolean {
		return href === '/admin' ? page.url.pathname === href : page.url.pathname.startsWith(href);
	}

	const currentLabel = $derived(nav.find((item) => isActive(item.href))?.label ?? 'Administration');

	async function logout() {
		await authClient.signOut();
		await goto('/admin/login');
	}
</script>

{#if isLogin}
	{@render children()}
{:else}
	<div class="min-h-screen bg-canvas lg:grid lg:grid-cols-[15rem_1fr]">
		<aside class="border-b border-white/10 bg-[#0b1f3a] text-white lg:flex lg:min-h-screen lg:flex-col lg:border-b-0">
			<div class="flex items-center justify-between gap-4 px-5 py-5">
				<a href="/admin" class="flex items-baseline gap-2 font-bold tracking-tight">
					Oxytim <span class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9fb0c4]">Recrutement</span>
				</a>
				<a href="/" class="text-xs text-[#c7d1de] underline underline-offset-4 lg:hidden">Voir le site</a>
			</div>

			<nav class="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-0" aria-label="Administration">
				{#each nav as item}
					<a
						href={item.href}
						class="whitespace-nowrap border-l-2 px-3 py-2.5 text-sm transition-colors {isActive(item.href) ? 'border-[#d2631d] bg-[#152b43] font-semibold text-white' : 'border-transparent text-[#c7d1de] hover:bg-[#12283e] hover:text-white'}"
						aria-current={isActive(item.href) ? 'page' : undefined}
					>{item.label}</a>
				{/each}
			</nav>

			<div class="mt-auto hidden border-t border-white/10 px-5 py-5 lg:block">
				<p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9fb0c4]">Espace privé</p>
				<p class="mt-2 text-sm text-[#e4e9f0]">Suivi des candidatures et des postes.</p>
			</div>
		</aside>

		<div class="min-w-0">
			<header class="flex flex-wrap items-center justify-between gap-4 border-b border-rule bg-surface px-5 py-3 lg:px-10">
				<div class="flex min-w-0 items-center gap-3">
					<p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">Espace recruteur</p>
					<span class="text-ink-subtle" aria-hidden="true">/</span>
					<p class="truncate text-sm font-semibold text-ink">{currentLabel}</p>
				</div>
				<div class="flex items-center gap-3 sm:gap-5">
					<a href="/" class="hidden text-sm text-ink-muted underline decoration-1 underline-offset-4 sm:inline">Voir le site</a>
					<ThemeToggle />
					<div class="flex items-center gap-3 border-l border-rule pl-3 sm:pl-5">
						<Avatar class="h-9 w-9 border border-rule" aria-label={user?.name ?? 'Admin'}>
							<AvatarImage src="/api/avatar" alt="" />
							<AvatarFallback class="bg-wash text-xs font-bold text-ink">{initials}</AvatarFallback>
						</Avatar>
						<div class="hidden sm:block">
							<p class="text-sm font-semibold leading-tight text-ink">{user?.name ?? 'Admin'}</p>
							<p class="text-xs text-ink-subtle">{user?.email ?? ''}</p>
						</div>
					</div>
					<Button type="button" variant="link" size="sm" class="h-auto p-0 text-xs font-semibold text-ink-muted underline decoration-1 underline-offset-4 hover:text-ink" onclick={logout}>Déconnexion</Button>
				</div>
			</header>
			<div class="p-5 lg:p-10">{@render children()}</div>
		</div>
	</div>
{/if}
