import { asc, eq } from 'drizzle-orm';
import { db } from './db/index.ts';
import { postes } from './db/schema.ts';

export function getOpenPostes() {
	return db.select().from(postes).where(eq(postes.statut, 'ouvert')).orderBy(asc(postes.createdAt));
}
