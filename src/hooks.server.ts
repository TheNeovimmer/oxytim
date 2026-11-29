import { building } from '$app/env';
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	const isAdminPath = event.url.pathname.startsWith('/admin');
	const isLogin = event.url.pathname === '/admin/login';

	if (isAdminPath && !isLogin && session?.user?.role !== 'admin') {
		redirect(303, '/admin/login');
	}

	if (isLogin && session?.user?.role === 'admin') {
		redirect(303, '/admin');
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle = handleBetterAuth;
