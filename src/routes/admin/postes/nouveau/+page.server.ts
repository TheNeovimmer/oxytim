import { savePoste } from '#lib/server/postes-admin.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => savePoste(await request.formData())
};
