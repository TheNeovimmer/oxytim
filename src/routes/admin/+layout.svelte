<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { authClient } from '#lib/auth-client.ts';
	import { Avatar, AvatarFallback, AvatarImage } from '#lib/components/ui/avatar/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import {
		RiArrowRightLine,
		RiBriefcase3Line,
		RiDashboardLine,
		RiFileList3Line,
		RiLogoutBoxLine,
		RiMessage2Line,
		RiSettings3Line,
		RiUser3Line
	} from 'remixicon-svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const nav = [
		{ href: '/admin', label: 'Vue d’ensemble', icon: RiDashboardLine },
		{ href: '/admin/postes', label: 'Postes', icon: RiBriefcase3Line },
		{ href: '/admin/candidatures', label: 'Candidatures', icon: RiFileList3Line },
		{ href: '/admin/messages', label: 'Messages', icon: RiMessage2Line },
		{ href: '/admin/parametres', label: 'Paramètres', icon: RiSettings3Line },
		{ href: '/admin/profil', label: 'Profil', icon: RiUser3Line }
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
	<div class="min-h-screen bg-canvas lg:grid lg:grid-cols-[16.5rem_1fr]">
		<aside class="border-b border-white/10 bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0">
			<div class="flex items-center justify-between gap-3 px-5 py-5">
				<a href="/admin" class="flex items-center gap-3">
					<img src="/logo.png" alt="Oxytim" class="brand-logo" />
					<span class="hidden border-l border-white/20 pl-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 sm:block">Recrutement</span>
				</a>
				<a href="/" class="text-xs font-semibold text-white/70 underline decoration-1 underline-offset-4 lg:hidden">Voir le site</a>
			</div>

			<p class="hidden px-5 pb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 lg:block">Gestion</p>

			<nav class="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-0" aria-label="Administration">
				{#each nav as item}
					{@const Icon = item.icon}
					<a
						href={item.href}
						class="admin-nav-link {isActive(item.href) ? 'is-active' : ''}"
						aria-current={isActive(item.href) ? 'page' : undefined}
					>
						<Icon class="h-4 w-4 shrink-0" />
						<span>{item.label}</span>
					</a>
				{/each}
			</nav>

			<div class="mt-auto hidden border-t border-white/10 px-5 py-5 lg:block">
				<p class="flex items-center gap-2 text-xs font-semibold text-white/80">
					<span class="h-1.5 w-1.5 bg-[#7ec8a3]" aria-hidden="true"></span>
					Espace opérationnel
				</p>
				<p class="mt-2 text-xs leading-5 text-white/50">Candidatures, postes et messages.</p>
			</div>
		</aside>

		<div class="min-w-0">
			<header class="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-rule bg-surface px-5 lg:px-10">
				<div class="flex min-w-0 items-center gap-3">
					<p class="hidden text-[11px] font-bold uppercase tracking-[0.14em] text-ink-subtle sm:block">Espace recruteur</p>
					<span class="hidden text-ink-subtle sm:block" aria-hidden="true">/</span>
					<p class="truncate text-sm font-bold text-ink">{currentLabel}</p>
				</div>
				<div class="flex items-center gap-3 sm:gap-5">
					<a href="/" class="hidden items-center gap-1.5 text-sm font-semibold text-ink-muted underline decoration-1 underline-offset-4 sm:inline-flex">
						Voir le site <RiArrowRightLine class="h-4 w-4" />
					</a>
					<ThemeToggle />
					<div class="flex items-center gap-3 border-l border-rule pl-3 sm:pl-5">
						<Avatar class="h-9 w-9 border border-rule" aria-label={user?.name ?? 'Admin'}>
							<AvatarImage src="/api/avatar" alt="" />
							<AvatarFallback class="bg-wash text-xs font-bold text-ink">{initials}</AvatarFallback>
						</Avatar>
						<div class="hidden lg:block">
							<p class="text-sm font-bold leading-tight text-ink">{user?.name ?? 'Admin'}</p>
							<p class="text-xs text-ink-subtle">{user?.email ?? ''}</p>
						</div>
					</div>
					<Button type="button" variant="link" size="sm" class="h-auto gap-1.5 p-0 text-xs font-semibold text-ink-muted underline decoration-1 underline-offset-4 hover:text-ink" onclick={logout}>
						<RiLogoutBoxLine class="h-4 w-4" />
						<span class="hidden sm:inline">Déconnexion</span>
					</Button>
				</div>
			</header>
			<div class="admin-page px-5 py-7 lg:px-10 lg:py-10">{@render children()}</div>
		</div>
	</div>
{/if}
