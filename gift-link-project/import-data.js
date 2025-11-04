// import-data.js
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: './github-backend/.env' });

const gifts = [
    { name: "Livre", category: "Culture", price: 15, description: "Roman best-seller" },
    { name: "Casque audio", category: "Électronique", price: 80, description: "Casque sans fil" },
    { name: "Abonnement Sportif", category: "Sport", price: 49.99, description: "Accès à des cours en ligne" },
    { name: "Bouteille Isotherme", category: "Maison", price: 25, description: "Garde au chaud ou au froid 24h" },
    { name: "Kit de brassage bière", category: "Hobby", price: 45, description: "Fabriquez votre propre bière" },
    { name: "Caméra Instantanée", category: "Photographie", price: 75, description: "Photos au format rétro" },
    { name: "Carte Cadeau Streaming", category: "Divertissement", price: 50, description: "Pour films et séries" },
    { name: "Jeu de Société Stratégique", category: "Jeux", price: 35, description: "Idéal pour les soirées entre amis" },
    { name: "Clavier Mécanique", category: "Électronique", price: 120, description: "Clavier de gaming haut de gamme" },
    { name: "Cours de Cuisine", category: "Expérience", price: 65, description: "Atelier sur les sushis" },
    { name: "Plante d'Intérieur", category: "Maison", price: 30, description: "Ficus lyrata, entretien facile" },
    { name: "Montre Connectée", category: "Électronique", price: 150, description: "Suivi d'activité et notifications" },
    { name: "Tasse à Café Isotherme", category: "Maison", price: 20, description: "Pour le café du matin" },
    { name: "Épée Laser Jouet", category: "Jouets", price: 12, description: "Pour les fans de science-fiction" },
    { name: "Bon pour Massage", category: "Bien-être", price: 90, description: "Massage relaxant d'une heure" },
    { name: "Drone Pliable", category: "High-Tech", price: 200, description: "Mini drone avec caméra HD" }
];

async function importData() {
    // Note : Ajout du chemin pour dotenv pour qu'il puisse trouver MONGODB_URI
    const client = new MongoClient(process.env.MONGODB_URI);
    
    try {
        await client.connect();
        const db = client.db('giftlink');
        
        await db.collection('gifts').deleteMany({}); 
        
        const result = await db.collection('gifts').insertMany(gifts);
        // Changement crucial ici : utiliser la concaténation (+) au lieu des backticks ()
        console.log(result.insertedCount + ' documents inserted');
        
    } catch (error) {
        console.error('Importation de données échouée:', error);
    } finally {
        await client.close();
    }
}

importData();
