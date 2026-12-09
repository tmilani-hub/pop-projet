const express = require('express');
const fs = require('fs').promises;
const net = require('net');
const path = require('path');
const app = express();
const port = Number(process.env.PORT) || 3000;

const cors = require('cors');
app.use(
    cors({
        origin: ['http://localhost:5500', 'http://127.0.0.1:5500'],
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    })
);

app.use(express.json());

app.get('/music-list', async (req, res, next) => {
    try {
        const fichiers = await fs.readdir(path.join(__dirname, 'music'));
        res.json(
            fichiers.filter((fichier) => path.extname(fichier).toLowerCase() === '.mp3').sort()
        );
    } catch (error) {
        next(error);
    }
});

app.get('/language', async (req, res) => {
    const a = await fs.readFile(path.join(__dirname, 'multer.json'), 'utf-8');
    const items = JSON.parse(a);
    res.json(items);
});
app.get('/language/:id', async (req, res) => {
    const a = await fs.readFile(path.join(__dirname, 'multer.json'), 'utf-8');
    const items = JSON.parse(a);
    const id = Number(req.params.id);

    const language = items.find((c) => c.id === id);
    res.json(language);
});

app.post('/users', (req, res) => {
    const nouvelUtilisateur = req.body;
    res.status(201).json({
        message: 'Utilisateur ajouté',
        utilisateur: nouvelUtilisateur,
    });
});

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/accueil', express.static(path.join(__dirname, 'accueil')));
app.use('/jeu', express.static(path.join(__dirname, 'jeu')));
app.use('/music', express.static(path.join(__dirname, 'music')));

app.get('/multer.json', (req, res) => {
    res.sendFile(path.join(__dirname, 'multer.json'));
});

app.get('/', (req, res) => {
    res.redirect('/accueil/accueil.html');
});

function verifierPortLibre(portCourant) {
    return new Promise((resolve, reject) => {
        const testeur = net.createServer();
        testeur.once('error', reject);
        testeur.listen(portCourant, () => {
            testeur.close((error) => {
                if (error) {
                    reject(error);
                    return;
                }

                resolve();
            });
        });
    });
}

async function demarrerServeur() {
    let portLibre = port;

    while (true) {
        try {
            await verifierPortLibre(portLibre);
            break;
        } catch (error) {
            if (error.code !== 'EADDRINUSE' || process.env.PORT || portLibre >= port + 20) {
                throw error;
            }

            console.warn(`Port ${portLibre} occupe, essai du port ${portLibre + 1}.`);
            portLibre++;
        }
    }

    app.listen(portLibre, () => {
        console.log(`POP-CODE disponible sur http://localhost:${portLibre}/accueil/accueil.html`);
    });
}

demarrerServeur().catch((error) => {
    console.error(`Impossible de démarrer POP-CODE : ${error.message}`);
    process.exitCode = 1;
});
