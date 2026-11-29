import { fail } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { applications, postes } from '#lib/server/db/schema.ts';
import { getOpenPostes } from '#lib/server/postes.ts';
import type { Actions, PageServerLoad } from './$types';

const allowedExtensions = ['pdf', 'doc', 'docx'];

function text(formData: FormData, key: string): string {
	return String(formData.get(key) ?? '').trim();
}

function validEmail(value: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validPhone(value: string): boolean {
	return /^(\+?216|0)?[2-9][0-9]{7}$/.test(value.replace(/[\s\-()]/g, ''));
}

export const load: PageServerLoad = async ({ url }) => ({
	postes: await getOpenPostes(),
	selectedPosteId: url.searchParams.get('poste') ?? ''
});

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const nom = text(formData, 'nom');
		const prenom = text(formData, 'prenom');
		const telephone = text(formData, 'telephone');
		const email = text(formData, 'email');
		const posteId = text(formData, 'posteId');
		const consentement = formData.get('consentement') === 'on';
		const cv = formData.get('cv');

		if (!nom || !prenom || !telephone || !email || !posteId) {
			return fail(400, { error: 'Veuillez renseigner tous les champs obligatoires.' });
		}
		if (!validEmail(email)) return fail(400, { error: 'Adresse e-mail invalide.' });
		if (!validPhone(telephone)) return fail(400, { error: 'Numéro tunisien attendu : +216 XX XXX XXX.' });
		if (!consentement) return fail(400, { error: 'Le consentement RGPD est obligatoire.' });
		if (!(cv instanceof File) || cv.size === 0) return fail(400, { error: 'Veuillez joindre votre CV.' });
		if (cv.size > 5 * 1024 * 1024) return fail(400, { error: 'Le CV ne doit pas dépasser 5 Mo.' });

		const extension = cv.name.split('.').pop()?.toLowerCase() ?? '';
		if (!allowedExtensions.includes(extension)) {
			return fail(400, { error: 'Formats acceptés : PDF, DOC, DOCX.' });
		}

		let poste = '';
		let resolvedPosteId: string | null = null;
		if (posteId === 'autre') {
			poste = text(formData, 'posteAutre');
			if (!poste) return fail(400, { error: 'Veuillez préciser le poste souhaité.' });
		} else {
			if (!/^[0-9a-f-]{36}$/i.test(posteId)) return fail(400, { error: 'Poste invalide.' });
			const [posteRow] = await db.select().from(postes).where(and(eq(postes.id, posteId), eq(postes.statut, 'ouvert'))).limit(1);
			if (!posteRow) return fail(400, { error: 'Ce poste n’est plus ouvert.' });
			poste = posteRow.titre;
			resolvedPosteId = posteRow.id;
		}

		const reference = `OXY-${Date.now().toString(36).toUpperCase()}${crypto.randomUUID().slice(0, 5).toUpperCase()}`;
		const competences = formData.getAll('competences').map(String);

		await db.insert(applications).values({
			reference,
			civilite: text(formData, 'civilite') || null,
			nom,
			prenom,
			dateNaissance: text(formData, 'dateNaissance') || null,
			lieuNaissance: text(formData, 'lieuNaissance') || null,
			nationalite: text(formData, 'nationalite') || null,
			etatCivil: text(formData, 'etatCivil') || null,
			nbEnfants: text(formData, 'nbEnfants') ? Number(text(formData, 'nbEnfants')) : null,
			telephone,
			email,
			adresse: text(formData, 'adresse') || null,
			ville: text(formData, 'ville') || null,
			villeAutre: text(formData, 'villeAutre') || null,
			codePostal: text(formData, 'codePostal') || null,
			poste,
			posteId: resolvedPosteId,
			posteAutre: posteId === 'autre' ? poste : null,
			experience: text(formData, 'experience') || null,
			disponibilite: text(formData, 'disponibilite') || null,
			pretention: text(formData, 'pretention') || null,
			competences,
			motivation: text(formData, 'motivation') || null,
			cvName: cv.name,
			cvType: cv.type || 'application/octet-stream',
			cvData: Buffer.from(await cv.arrayBuffer()).toString('base64'),
			consentement
		});

		return { success: true, reference };
	}
};
