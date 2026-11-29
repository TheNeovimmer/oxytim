import { fail } from '@sveltejs/kit';
import { isCurrency } from '#lib/currency.ts';
import { getCurrency, setCurrency } from '#lib/server/settings.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ currency: await getCurrency() });

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const currency = String(formData.get('currency') ?? '');
		if (!isCurrency(currency)) return fail(400, { error: 'Devise invalide.' });
		await setCurrency(currency);
		return { saved: true, currency };
	}
};
