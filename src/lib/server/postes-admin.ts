import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from './db/index.ts';
import { postes } from './db/schema.ts';
import { contrats, statutsPoste } from '#lib/poste-options.ts';

export function extractPosteValues(formData: FormData) {
	return {
		titre: String(formData.get('titre') ?? '').trim(),
		contrat: String(formData.get('contrat') ?? '').trim(),
		salaireMin: String(formData.get('salaireMin') ?? '').trim(),
		salaireMax: String(formData.get('salaireMax') ?? '').trim(),
		ville: String(formData.get('ville') ?? '').trim(),
		description: String(formData.get('description') ?? '').trim(),
		missions: String(formData.get('missions') ?? '').trim(),
		profil: String(formData.get('profil') ?? '').trim(),
		statut: String(formData.get('statut') ?? 'ouvert').trim()
	};
}

export async function savePoste(formData: FormData, id?: string) {
	const values = extractPosteValues(formData);

	if (!values.titre || !values.contrat || !values.description) {
		return fail(400, { error: 'Le titre, le contrat et la description sont obligatoires.', values });
	}
	if (!contrats.includes(values.contrat)) {
		return fail(400, { error: 'Contrat invalide.', values });
	}
	if (!statutsPoste.includes(values.statut)) {
		return fail(400, { error: 'Statut invalide.', values });
	}
	const min = values.salaireMin ? Number(values.salaireMin) : null;
	const max = values.salaireMax ? Number(values.salaireMax) : null;
	if (min !== null && (!Number.isFinite(min) || min < 0)) return fail(400, { error: 'Salaire minimum invalide.', values });
	if (max !== null && (!Number.isFinite(max) || max < 0)) return fail(400, { error: 'Salaire maximum invalide.', values });
	if (min !== null && max !== null && min > max) return fail(400, { error: 'Le salaire minimum ne peut pas dépasser le maximum.', values });

	const poste = {
		titre: values.titre,
		contrat: values.contrat,
		salaireMin: min,
		salaireMax: max,
		ville: values.ville || 'Tunis',
		description: values.description,
		missions: values.missions || null,
		profil: values.profil || null,
		statut: values.statut,
		updatedAt: new Date()
	};

	if (id) {
		await db.update(postes).set(poste).where(eqPoste(id));
	} else {
		await db.insert(postes).values(poste);
	}

	redirect(303, '/admin/postes');
}

function eqPoste(id: string) {
	return eq(postes.id, id);
}
