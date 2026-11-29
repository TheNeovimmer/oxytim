# Oxytim — Recrutement

Site SvelteKit de recrutement : formulaire de candidature public, page contact et espace recruteur protégé. Les données sont stockées dans Neon via Drizzle ; l'authentification est gérée par Better Auth.

## Démarrage

1. Installer les dépendances : `npm install`
2. Copier `.env.example` vers `.env` et renseigner `DATABASE_URL`, `ORIGIN` (ex. `http://localhost:5173`) et `BETTER_AUTH_SECRET` (32 caractères aléatoires).
3. Créer les tables : `npm run db:push`
4. Lancer le serveur : `npm run dev`

## Pages

- `/` — présentation des postes
- `/candidature` — formulaire en 3 étapes, CV stocké en base
- `/contact` — message transmis à l'équipe recrutement
- `/admin/login` — connexion recruteur
- `/admin` — liste des candidatures, changement de statut et lecture du dossier

## Premier compte admin

Créer un compte recruteur avec la commande :

```sh
npm run create-admin -- admin@oxytim.com 'mot-de-passe'
```

Le script crée l'utilisateur avec le rôle `admin`.

## Vérification

```sh
npm run check
npm run build
```
