pop projet

codeur: Soan, Léandre, Vincenzo et le sublisime Thomas.

but: c'est un projet d'apprentisage sur deux semaine appeler "fil rouge". L'appli consiste a retrouver des logo de code dans une image et les écrire
il aura plusieur autre s fonctionnalité et 5 page.

fonctionnalité: vie, rejouer, détéction de clavier, et autre. 

## Back-end

- API : `back/index.php`
- Base de données : `back/database/pop_code.sql` (base `pop_code`)

### Lancement local (WAMP64)

1. Démarrer WAMP64 (icône verte).
2. Déposer le projet dans `C:\wamp64\www\pop-projet-main`.
3. Ouvrir phpMyAdmin (`http://localhost/phpmyadmin`) et importer `back/database/pop_code.sql`.
4. Ouvrir l'accueil : `http://localhost/pop-projet-main/accueil/accueil.html`.

Le projet peut aussi être lancé avec `npm run serveur`. Le serveur essaie le port 3000 puis les ports suivants si nécessaire, et affiche l'adresse exacte de l'accueil dans le terminal.

Pour ajouter la musique, déposer un fichier MP3 dans `music`. Le premier fichier par ordre alphabétique sera lu en boucle dans le jeu. Le navigateur peut demander un clic pour autoriser la lecture audio.

Le décor animé du jeu est chargé depuis `assets/fond-jeu.mp4`. Le fichier `assets/fond-jeu.jpg` reste affiché comme image de secours pendant le chargement ou si la vidéo est indisponible.

### Routes

- `GET /` : accueil de l'API
- `GET /language` : liste des langages
- `GET /language/{id}` : détail d'un langage
- `POST /language` : ajout d'un langage
- `GET /users` : liste des utilisateurs
- `POST /users` : ajout d'un utilisateur