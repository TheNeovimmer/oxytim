import { count, desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { applications, contacts, postes } from '#lib/server/db/schema.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [rows, postesRows, counts, unread, messages] = await Promise.all([
		db.select({
			id: applications.id,
			reference: applications.reference,
			nom: applications.nom,
			prenom: applications.prenom,
			poste: applications.poste,
			status: applications.status,
			createdAt: applications.createdAt
		}).from(applications).orderBy(desc(applications.createdAt)).limit(6),
		db.select({ id: postes.id, titre: postes.titre, statut: postes.statut, contrat: postes.contrat, ville: postes.ville }).from(postes).orderBy(desc(postes.createdAt)),
		db.select({ status: applications.status, count: count() }).from(applications).groupBy(applications.status),
		db.select({ count: count() }).from(contacts).where(eq(contacts.lu, false)),
		db.select({ id: contacts.id, nom: contacts.nom, sujet: contacts.sujet, lu: contacts.lu, createdAt: contacts.createdAt }).from(contacts).orderBy(desc(contacts.createdAt)).limit(4)
	]);

	return {
		applications: rows,
		postes: postesRows,
		counts: Object.fromEntries(counts.map((row) => [row.status, row.count])),
		total: Object.values(Object.fromEntries(counts.map((row) => [row.status, row.count]))).reduce((sum, n) => sum + n, 0),
		openPostes: postesRows.filter((poste) => poste.statut === 'ouvert').length,
		unread: unread[0]?.count ?? 0,
		messages
	};
};
