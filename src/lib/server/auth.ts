import { BETTER_AUTH_SECRET, ORIGIN } from '$app/env/private';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { betterAuth } from 'better-auth/minimal';
import { admin } from 'better-auth/plugins';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';
import { account, session, user, verification } from '#lib/server/db/schema.ts';

export const auth = betterAuth({
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, {
		provider: 'pg',
		schema: { user, session, account, verification }
	}),
	emailAndPassword: { enabled: true, minPasswordLength: 8 },
	plugins: [
		admin({ adminRoles: ['admin'], defaultRole: 'user' }),
		sveltekitCookies(getRequestEvent)
	]
});
