const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Sert tous les fichiers du dossier actuel

// Configuration Google Sheets
const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const spreadsheetId = '1H2o0cRLkrfaeheO7gUbgC3DwCyWI-xehgA6_FeK2wjo';

// Route pour envoyer les données du formulaire
app.post('/envoyer-formulaire', async (req, res) => {
    try {
        const { name, phone, city, quantity } = req.body;

        // Obtenir la date et l'heure actuelles
        const now = new Date();
        const date = now.toLocaleDateString('fr-FR'); // Format français pour la date
        const time = now.toLocaleTimeString('fr-FR'); // Format français pour l'heure

        console.log('📝 Données reçues:', { name, phone, city, quantity });

        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        // Ajouter les données dans Google Sheets (ligne 2 et suivantes)
        await sheets.spreadsheets.values.append({
            spreadsheetId: spreadsheetId,
            range: 'formulaire!A2', // Commence à la ligne 2 (A1 contient les en-têtes)
            valueInputOption: 'USER_ENTERED',
            resource: {
                values: [[name, phone, city, quantity, `${date} ${time}`]],
                // nom, numero telephone, ville, qte du produit, date
                // date contient la date et l'heure de soumission
            },
        });

        console.log('✅ Données envoyées à Google Sheets avec succès!');
        
        res.json({ 
            success: true, 
            message: 'Commande enregistrée avec succès!' 
        });

    } catch (error) {
        console.error('❌ Erreur lors de l\'envoi:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Erreur lors de l\'enregistrement de la commande' 
        });
    }
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`🚀 SERVEUR DÉMARRÉ AVEC SUCCÈS!`);
    console.log(`${'='.repeat(50)}`);
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`📝 Formulaire: http://localhost:${PORT}/index.html`);
    console.log(`📊 Google Sheet ID: ${spreadsheetId}`);
    console.log(`${'='.repeat(50)}\n`);
});