import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
	console.error('DATABASE_URL is not set');
	process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const postes = [
	{
		titre: 'Conseiller Clientèle Santé',
		contrat: 'CDI',
		salaireMin: 2167,
		salaireMax: 2667,
		ville: 'Tunis',
		description: 'Accompagnement des adhérents, remboursements et tiers payant.',
		missions: 'Répondre aux appels des adhérents\nInstruire les demandes de remboursement\nAssurer le suivi des dossiers tiers payant',
		profil: 'Écoute active, sens du détail et goût pour le travail en équipe.'
	},
	{
		titre: 'Conseiller Courtage Assurance',
		contrat: 'CDI',
		salaireMin: 2333,
		salaireMax: 2917,
		ville: 'Ariana',
		description: 'Vente auto, habitation et prévoyance auprès d’un portefeuille constitué.',
		missions: 'Développer le portefeuille clients\nConseiller et vendre les contrats auto, habitation et prévoyance\nAssurer la fidélisation',
		profil: 'Aisance commerciale, négociation et connaissance du courtage.'
	},
	{
		titre: 'Superviseur d’Équipe',
		contrat: 'CDI',
		salaireMin: 2917,
		salaireMax: 3500,
		ville: 'Tunis',
		description: 'Management, coaching et pilotage de la performance du centre d’appel.',
		missions: 'Animer et coacher une équipe de conseillers\nPiloter les indicateurs de performance\nOrganiser la montée en compétences',
		profil: 'Expérience managériale en centre d’appel et sens du collectif.'
	}
];

const [{ count }] = await sql`SELECT count(*)::int AS count FROM postes`;
if (count > 0) {
	console.log('Postes déjà présents, aucun ajout.');
	process.exit(0);
}

for (const poste of postes) {
	await sql`
		INSERT INTO postes (titre, contrat, salaire_min, salaire_max, ville, description, missions, profil)
		VALUES (${poste.titre}, ${poste.contrat}, ${poste.salaireMin}, ${poste.salaireMax}, ${poste.ville}, ${poste.description}, ${poste.missions}, ${poste.profil})
	`;
}

console.log(`${postes.length} postes créés.`);
