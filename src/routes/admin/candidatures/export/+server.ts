import { and, desc } from 'drizzle-orm';
import { conditionsFor, csvCell } from '#lib/server/candidatures-query.ts';
import { db } from '#lib/server/db/index.ts';
import { applications } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
	const conditions = conditionsFor(url);
	const rows = await db.select({
		reference: applications.reference, nom: applications.nom, prenom: applications.prenom,
		email: applications.email, telephone: applications.telephone, poste: applications.poste,
		status: applications.status, createdAt: applications.createdAt,
		experience: applications.experience, pretention: applications.pretention
	}).from(applications).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(applications.createdAt));

	const header = ['Référence', 'Nom', 'Prénom', 'E-mail', 'Téléphone', 'Poste', 'Statut', 'Date', 'Expérience', 'Prétention'];
	const lines = [header, ...rows.map((row) => [
		row.reference, row.nom, row.prenom, row.email, row.telephone, row.poste, row.status,
		row.createdAt.toISOString().slice(0, 10), row.experience ?? '', row.pretention ?? ''
	])].map((cells) => cells.map(csvCell).join(','));
	return new Response('\uFEFF' + lines.join('\r\n'), {
		headers: {
			'Content-Type': 'text/csv; charset=utf-8',
			'Content-Disposition': 'attachment; filename="candidatures-oxytim.csv"'
		}
	});
};
