import { count, desc, eq, inArray } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { contacts } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

const isUuid = (value: string) => /^[0-9a-f-]{36}$/i.test(value);

export const load: PageServerLoad = async () => {
	const [messages, unread] = await Promise.all([
		db.select().from(contacts).orderBy(desc(contacts.createdAt)),
		db.select({ count: count() }).from(contacts).where(eq(contacts.lu, false))
	]);
	return { messages, unread: unread[0]?.count ?? 0 };
};

export const actions: Actions = {
	markRead: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		if (!isUuid(id)) return fail(400, { error: 'Message invalide.' });
		await db.update(contacts).set({ lu: true }).where(eq(contacts.id, id));
		return { success: true };
	},
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		if (!isUuid(id)) return fail(400, { error: 'Message invalide.' });
		await db.delete(contacts).where(eq(contacts.id, id));
		return { success: true };
	},
	bulkRead: async ({ request }) => {
		const ids = (await request.formData()).getAll('id').map(String).filter(isUuid);
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins un message.' });
		await db.update(contacts).set({ lu: true }).where(inArray(contacts.id, ids));
		return { success: true, count: ids.length };
	},
	bulkDelete: async ({ request }) => {
		const ids = (await request.formData()).getAll('id').map(String).filter(isUuid);
		if (!ids.length) return fail(400, { error: 'Sélectionnez au moins un message.' });
		await db.delete(contacts).where(inArray(contacts.id, ids));
		return { success: true, count: ids.length };
	}
};
