import { boolean, date, integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').notNull().default(false),
	image: text('image'),
	role: text('role').notNull().default('user'),
	banned: boolean('banned').notNull().default(false),
	banReason: text('ban_reason'),
	banExpires: timestamp('ban_expires'),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
	token: text('token').notNull().unique(),
	expiresAt: timestamp('expires_at').notNull(),
	ipAddress: text('ip_address'),
	userAgent: text('user_agent'),
	impersonatedBy: text('impersonated_by'),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const account = pgTable('account', {
	id: text('id').primaryKey(),
	userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
	accountId: text('account_id').notNull(),
	providerId: text('provider_id').notNull(),
	accessToken: text('access_token'),
	refreshToken: text('refresh_token'),
	idToken: text('id_token'),
	accessTokenExpiresAt: timestamp('access_token_expires_at'),
	refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
	scope: text('scope'),
	password: text('password'),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const verification = pgTable('verification', {
	id: text('id').primaryKey(),
	identifier: text('identifier').notNull(),
	value: text('value').notNull(),
	expiresAt: timestamp('expires_at').notNull(),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const settings = pgTable('settings', {
	id: text('id').primaryKey(),
	currency: text('currency').notNull().default('TND'),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const postes = pgTable('postes', {
	id: uuid('id').primaryKey().defaultRandom(),
	titre: text('titre').notNull(),
	contrat: text('contrat').notNull(),
	salaireMin: integer('salaire_min'),
	salaireMax: integer('salaire_max'),
	ville: text('ville').notNull().default('Tunis'),
	description: text('description').notNull().default(''),
	missions: text('missions'),
	profil: text('profil'),
	statut: text('statut').notNull().default('ouvert'),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow()
});

export const applications = pgTable('applications', {
	id: uuid('id').primaryKey().defaultRandom(),
	reference: text('reference').notNull().unique(),
	posteId: uuid('poste_id').references(() => postes.id, { onDelete: 'set null' }),
	status: text('status').notNull().default('nouvelle'),
	createdAt: timestamp('created_at').notNull().defaultNow(),
	updatedAt: timestamp('updated_at').notNull().defaultNow(),
	civilite: text('civilite'),
	nom: text('nom').notNull(),
	prenom: text('prenom').notNull(),
	dateNaissance: date('date_naissance'),
	lieuNaissance: text('lieu_naissance'),
	nationalite: text('nationalite'),
	etatCivil: text('etat_civil'),
	nbEnfants: integer('nb_enfants'),
	telephone: text('telephone').notNull(),
	email: text('email').notNull(),
	adresse: text('adresse'),
	ville: text('ville'),
	villeAutre: text('ville_autre'),
	codePostal: text('code_postal'),
	poste: text('poste').notNull(),
	posteAutre: text('poste_autre'),
	experience: text('experience'),
	disponibilite: text('disponibilite'),
	pretention: text('pretention'),
	competences: text('competences').array().notNull().default([]),
	motivation: text('motivation'),
	cvName: text('cv_name').notNull(),
	cvType: text('cv_type').notNull(),
	cvData: text('cv_data').notNull(),
	consentement: boolean('consentement').notNull()
});

export const contacts = pgTable('contacts', {
	id: uuid('id').primaryKey().defaultRandom(),
	nom: text('nom').notNull(),
	email: text('email').notNull(),
	sujet: text('sujet').notNull(),
	message: text('message').notNull(),
	lu: boolean('lu').notNull().default(false),
	createdAt: timestamp('created_at').notNull().defaultNow()
});
