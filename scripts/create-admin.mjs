import { randomUUID } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { hashPassword } from 'better-auth/crypto';

const [email, password] = process.argv.slice(2);
if (!email || !password || !email.includes('@')) {
	console.error('Usage: npm run create-admin -- admin@exemple.com mot-de-passe');
	process.exit(1);
}
if (!process.env.DATABASE_URL) {
	console.error('DATABASE_URL is not set');
	process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const id = randomUUID();
const hashedPassword = await hashPassword(password);
const now = new Date();

await sql`
	insert into "user" (id, name, email, email_verified, role, created_at, updated_at)
	values (${id}, ${email.split('@')[0]}, ${email.toLowerCase()}, true, 'admin', ${now}, ${now})
`;
await sql`
	insert into "account" (id, user_id, account_id, provider_id, password, created_at, updated_at)
	values (${randomUUID()}, ${id}, ${id}, 'credential', ${hashedPassword}, ${now}, ${now})
`;

console.log('Compte admin créé : ' + email);
