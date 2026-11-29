import { fail } from '@sveltejs/kit';
import { and, asc, count, desc, eq, inArray } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { conditionsFor } from '#lib/server/candidatures-query.ts';
import { applications, postes } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

const statuses = ['nouvelle', 'en-cours', 'entretien', 'acceptee', 'refusee'] as const;
const isUuid = (value: string) => /^[0-9a-f-]{36}$/i.test(value);

function selectedIds(formData: FormData): string[] {
	return formData.getAll('id').map(String).filter(isUuid);
}

export const load: PageServerLoad = async ({ url }) => {
	const conditions = conditionsFor(url);
	const [rows, postesRows, counts] = await Promise.all([
		db.select({
			id: applications.id,
			reference: applications.reference,
			nom: applications.nom,
			prenom: applications.prenom,
			email: applications.email,
			poste: applications.poste,
			status: applications.status,
			createdAt: applications.createdAt
		}).from(applications).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(applications.createdAt)).limit(200),
		db.select({ id: postes.id, titre: postes.titre }).from(postes).orderBy(asc(postes.createdAt)),
		db.select({ status: applications.status, count: count() }).from(applications).groupBy(applications.status)
	]);

	return {
		applications: rows,
		postes: postesRows,
		counts: Object.fromEntries(counts.map((row) => [row.status, row.count])),
		filters: { statut: url.searchParams.get('statut') ?? '', posteId: url.searchParams.get('poste') ?? '', q: (url.searchParams.get('q') ?? '').trim() }
	};
};

export const actions: Actions = {
	updateStatus: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		const status = String(formData.get('status') ?? '');
		if (!statuses.includes(status as (typeof statuses)[number])) return fail(400, { error: 'Statut invalide.' });
		if (!isUuid(id)) return fail(400, { error: 'Candidature invalide.' });
		await db.update(applications).set({ status, updatedAt: new Date() }).where(eq(applications.id, id));
		return { success: true };
	},
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		if (!isUuid(id)) return fail(400, { error: 'Candidature invalide.' });
		await db.delete(applications).where(eq(applications.id, id));
		return { success: true };
	},
	bulkStatus: async ({ request }) => {
		const formData = await request.formData();
		const ids = selectedIds(formData);
		const status = String(formData.get('status') ?? '');
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins une candidature.' });
		if (!statuses.includes(status as (typeof statuses)[number])) return fail(400, { error: 'Statut invalide.' });
		await db.update(applications).set({ status, updatedAt: new Date() }).where(inArray(applications.id, ids));
		return { success: true, count: ids.length };
	},
	bulkDelete: async ({ request }) => {
		const ids = selectedIds(await request.formData());
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins une candidature.' });
		await db.delete(applications).where(inArray(applications.id, ids));
		return { success: true, count: ids.length };
	},

};
