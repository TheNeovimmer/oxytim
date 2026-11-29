import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];

export const GET: RequestHandler = async ({ setHeaders }) => {
	const [row] = await db.select({ name: user.name, image: user.image }).from(user).where(eq(user.role, 'admin')).limit(1);

	setHeaders({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });

	const image = row?.image;
	const marker = image?.indexOf(';base64,') ?? -1;
	const mime = marker > 0 ? image!.slice(5, marker) : '';
	if (marker > 0 && allowedTypes.includes(mime)) {
		return new Response(Buffer.from(image!.slice(marker + 8), 'base64'), { headers: { 'Content-Type': mime } });
	}

	const initial = (row?.name ?? 'A').trim().charAt(0).toUpperCase() || 'A';
	const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" fill="#0b1f3a"/><text x="64" y="80" text-anchor="middle" font-family="Arial,sans-serif" font-size="56" font-weight="700" fill="#ffffff">' + initial + '</text></svg>';
	return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
