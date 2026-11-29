import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import { getCurrency } from '#lib/server/settings.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
	const [[admin], currency] = await Promise.all([
		db.select({ name: user.name }).from(user).where(eq(user.role, 'admin')).limit(1),
		getCurrency()
	]);
	return { currency, recruiterName: admin?.name ?? 'Équipe recrutement' };
};
