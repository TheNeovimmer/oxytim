import { eq } from 'drizzle-orm';
import { isCurrency, type Currency } from '#lib/currency.ts';
import { db } from './db/index.ts';
import { settings } from './db/schema.ts';

export async function getCurrency(): Promise<Currency> {
	const [row] = await db.select({ currency: settings.currency }).from(settings).where(eq(settings.id, 'general')).limit(1);
	return isCurrency(row?.currency) ? row.currency : 'TND';
}

export async function setCurrency(value: string): Promise<void> {
	if (!isCurrency(value)) throw new Error('Devise invalide');
	await db.insert(settings).values({ id: 'general', currency: value }).onConflictDoUpdate({
		target: settings.id,
		set: { currency: value, updatedAt: new Date() }
	});
}
