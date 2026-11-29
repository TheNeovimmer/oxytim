import { fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

const MAX_AVATAR_BYTES = 512 * 1024;
const allowedTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

export const load: PageServerLoad = async ({ locals }) => ({
	profile: {
		name: locals.user?.name ?? '',
		email: locals.user?.email ?? '',
		hasImage: Boolean(locals.user?.image)
	}
});

export const actions: Actions = {
	default: async ({ request, locals }) => {
		if (!locals.user) return fail(401, { error: 'Session expirée.' });

		const formData = await request.formData();
		const name = String(formData.get('name') ?? '').trim();
		if (name.length < 2 || name.length > 80) {
			return fail(400, { error: 'Le nom doit contenir entre 2 et 80 caractères.' });
		}

		const file = formData.get('avatar');
		let image: string | null | undefined;
		if (file instanceof File && file.size > 0) {
			if (!allowedTypes.has(file.type) || file.size > MAX_AVATAR_BYTES) {
				return fail(400, { error: 'Image invalide : PNG, JPEG, WebP ou GIF, 512 Ko maximum.' });
			}
			image = 'data:' + file.type + ';base64,' + Buffer.from(await file.arrayBuffer()).toString('base64');
		} else if (formData.get('removeAvatar') === 'on') {
			image = null;
		}

		await db.update(user).set({
			name,
			...(image !== undefined ? { image } : {}),
			updatedAt: new Date()
		}).where(eq(user.id, locals.user.id));

		return { saved: true };
	}
};
