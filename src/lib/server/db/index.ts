import { DATABASE_URL } from '$app/env/private';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema.ts';

const sql = neon(DATABASE_URL);

export const db = drizzle(sql, { schema });
export { schema };
