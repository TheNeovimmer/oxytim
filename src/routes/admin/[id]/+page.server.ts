import { error, fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { applications } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

const statuses = ['nouvelle', 'en-cours', 'entretien', 'acceptee', 'refusee'] as const;

export const load: PageServerLoad = async ({ params }) => {
	const [application] = await db.select().from(applications).where(eq(applications.id, params.id)).limit(1);
	if (!application) error(404, 'Candidature introuvable');
	return { application };
};

export const actions: Actions = {
	updateStatus: async ({ request, params }) => {
		const formData = await request.formData();
		const status = String(formData.get('status') ?? '');
		if (!statuses.includes(status as (typeof statuses)[number])) {
			return fail(400, { error: 'Statut invalide.' });
		}
		await db.update(applications).set({ status, updatedAt: new Date() }).where(eq(applications.id, params.id));
		return { success: true };
	},
	delete: async ({ params }) => {
		await db.delete(applications).where(eq(applications.id, params.id));
		redirect(303, '/admin/candidatures');
	}
};
