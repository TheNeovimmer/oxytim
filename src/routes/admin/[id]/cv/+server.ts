import { error } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { applications } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const [application] = await db.select({
		cvName: applications.cvName,
		cvType: applications.cvType,
		cvData: applications.cvData
	}).from(applications).where(eq(applications.id, params.id)).limit(1);

	if (!application) error(404, 'CV introuvable');

	const name = application.cvName.replace(/[\r\n"]/g, '_');
	return new Response(Buffer.from(application.cvData, 'base64'), {
		headers: {
			'Content-Type': application.cvType,
			'Content-Disposition': 'attachment; filename="' + name + '"'
		}
	});
};
