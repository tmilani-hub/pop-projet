const express = require('express');
const fs = require('fs').promises;
const app = express();
const port = 3000;

app.use(express.json());

// Route racine
app.get('/', (req, res) => {
    res.send('Bienvenue sur mon API !');
});

// Liste des utilisateurs
app.get('/language', async (req, res) => {
    const a = await fs.readFile('./multer.json', 'utf-8');
    const items = JSON.parse(a);
    res.json(items);
});
app.get('/language/:id', async (req, res) => {
    const a = await fs.readFile('./multer.json', 'utf-8');
    const items = JSON.parse(a);
      const id = Number(req.params.id)

    const laguage = items.find((c) => c.id === id)
    res.json(laguage);
});

// Ajouter un utilisateur
app.post('/users', (req, res) => {
    const nouvelUtilisateur = req.body;
    res.status(201).json({
        message: 'Utilisateur ajouté',
        utilisateur: nouvelUtilisateur,
    });
});

// Lancement du serveur
app.listen(port, () => {
    console.log(`API en cours sur http://localhost:${port}`);
});
