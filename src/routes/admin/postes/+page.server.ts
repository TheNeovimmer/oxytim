import { count, desc, eq, inArray } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { applications, postes } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

const isUuid = (value: string) => /^[0-9a-f-]{36}$/i.test(value);

export const load: PageServerLoad = async () => ({
	postes: await db.select({
		id: postes.id,
		titre: postes.titre,
		contrat: postes.contrat,
		salaireMin: postes.salaireMin,
		salaireMax: postes.salaireMax,
		ville: postes.ville,
		statut: postes.statut,
		createdAt: postes.createdAt,
		candidatures: count(applications.id)
	}).from(postes).leftJoin(applications, eq(applications.posteId, postes.id)).groupBy(postes.id).orderBy(desc(postes.createdAt))
});

export const actions: Actions = {
	toggle: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		if (!isUuid(id)) return fail(400, { error: 'Poste invalide.' });
		const [poste] = await db.select({ statut: postes.statut }).from(postes).where(eq(postes.id, id)).limit(1);
		if (!poste) return fail(400, { error: 'Poste introuvable.' });
		await db.update(postes).set({ statut: poste.statut === 'ouvert' ? 'ferme' : 'ouvert', updatedAt: new Date() }).where(eq(postes.id, id));
		return { success: true };
	},
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		if (!isUuid(id)) return fail(400, { error: 'Poste invalide.' });
		await db.delete(postes).where(eq(postes.id, id));
		return { success: true };
	},
	bulkStatus: async ({ request }) => {
		const formData = await request.formData();
		const ids = formData.getAll('id').map(String).filter(isUuid);
		const statut = String(formData.get('statut') ?? '');
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins un poste.' });
		if (statut !== 'ouvert' && statut !== 'ferme') return fail(400, { error: 'Statut invalide.' });
		await db.update(postes).set({ statut, updatedAt: new Date() }).where(inArray(postes.id, ids));
		return { success: true, count: ids.length };
	},
	bulkDelete: async ({ request }) => {
		const ids = (await request.formData()).getAll('id').map(String).filter(isUuid);
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins un poste.' });
		await db.delete(postes).where(inArray(postes.id, ids));
		return { success: true, count: ids.length };
	}
};
