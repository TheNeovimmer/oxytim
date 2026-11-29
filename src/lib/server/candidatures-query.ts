import { and, eq, ilike, or, type SQL } from 'drizzle-orm';
import { applications } from './db/schema.ts';

const statuses = ['nouvelle', 'en-cours', 'entretien', 'acceptee', 'refusee'] as const;
const isUuid = (value: string) => /^[0-9a-f-]{36}$/i.test(value);

export function conditionsFor(url: URL): SQL[] {
	const statut = url.searchParams.get('statut') ?? '';
	const posteId = url.searchParams.get('poste') ?? '';
	const q = (url.searchParams.get('q') ?? '').trim();
	const conditions: SQL[] = [];

	if (statuses.includes(statut as (typeof statuses)[number])) conditions.push(eq(applications.status, statut));
	if (isUuid(posteId)) conditions.push(eq(applications.posteId, posteId));
	if (q) {
		const like = `%${q}%`;
		const search = or(
			ilike(applications.nom, like),
			ilike(applications.prenom, like),
			ilike(applications.email, like),
			ilike(applications.reference, like),
			ilike(applications.poste, like)
		);
		if (search) conditions.push(search);
	}
	return conditions;
}

export function csvCell(value: unknown): string {
	let text = value === null || value === undefined ? '' : String(value);
	if (/^[=+\-@]/.test(text)) text = `'${text}`;
	return `"${text.replace(/"/g, '""')}"`;
}
