import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { contacts } from '#lib/server/db/schema.ts';
import type { Actions } from './$types';

function text(formData: FormData, key: string): string {
	return String(formData.get(key) ?? '').trim();
}

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const nom = text(formData, 'nom');
		const email = text(formData, 'email');
		const sujet = text(formData, 'sujet');
		const message = text(formData, 'message');

		if (!nom || !email || !sujet || !message) {
			return fail(400, { error: 'Tous les champs sont obligatoires.' });
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, { error: 'Adresse e-mail invalide.' });
		}

		await db.insert(contacts).values({ nom, email, sujet, message });
		return { success: true };
	}
};
