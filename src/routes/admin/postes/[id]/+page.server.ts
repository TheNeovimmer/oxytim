import { error } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { postes } from '#lib/server/db/schema.ts';
import { savePoste } from '#lib/server/postes-admin.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	if (!/^[0-9a-f-]{36}$/i.test(params.id)) error(404, 'Poste introuvable');
	const [poste] = await db.select().from(postes).where(eq(postes.id, params.id)).limit(1);
	if (!poste) error(404, 'Poste introuvable');
	return { poste };
};

export const actions: Actions = {
	default: async ({ request, params }) => savePoste(await request.formData(), params.id)
};
