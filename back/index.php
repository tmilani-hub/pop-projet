<?php
/**
 * POP-CODE — Back-end
 * API REST en PHP
 * Stack : WAMP64 (Apache + MySQL / MariaDB + PHP) + phpMyAdmin
 *
 * Base de données : pop_code
 * Tables : languages, users
 */

header('Content-Type: application/json; charset=utf-8');

// ---- Configuration de la base de données (WAMP64 par défaut : root / vide) ----
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'pop_code');
define('DB_USER', 'root');
define('DB_PASS', '');

// ---- Helpers ----

function jsonReponse(array $donnees, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
}

function erreur(string $message, int $code = 404): void
{
    jsonReponse(['error' => 'Erreur', 'message' => $message], $code);
}

function baseDonnees(): PDO
{
    $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]
        );
    }

    return $pdo;
}

function langueDepuisLigne(array $row): array
{
    $alternatives = [];
    if (!empty($row['alternatives'])) {
        $decoded = is_array($row['alternatives'])
            ? $row['alternatives']
            : json_decode((string) $row['alternatives'], true);
        if (is_array($decoded)) {
            $alternatives = $decoded;
        }
    }

    return [
        'id' => (int) $row['id'],
        'name' => $row['name'],
        'label' => $row['label'],
        'description' => $row['description'],
        'logo' => $row['logo'],
        'acronyme' => $row['acronyme'],
        'points' => (int) ($row['points'] ?? 1),
        'alternatives' => $alternatives,
    ];
}

// ---- Récupération et parsing de la route (ex : "language/3") ----

$route = $_GET['route'] ?? '';
$segments = [];
if ($route !== '') {
    $segments = array_values(
        array_filter(
            array_map('trim', explode('/', $route)),
            function ($segment) {
                return $segment !== '';
            }
        )
    );
}

try {
    // GET / -> accueil de l'API
    if (count($segments) === 0) {
        jsonReponse(['message' => 'Bienvenue sur mon API !', 'projet' => 'POP-CODE']);
        return;
    }

    if ($segments[0] === 'music-list' && count($segments) === 1) {
        if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
            erreur('Method not allowed', 405);
            return;
        }

        $musicDirectory = __DIR__ . '/../music';
        if (!is_dir($musicDirectory)) {
            erreur('Dossier music introuvable', 500);
            return;
        }

        $files = scandir($musicDirectory);
        if ($files === false) {
            erreur('Impossible de lire le dossier music', 500);
            return;
        }

        $tracks = array_values(array_filter($files, function ($file) use ($musicDirectory) {
            return is_file($musicDirectory . DIRECTORY_SEPARATOR . $file)
                && strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'mp3';
        }));
        sort($tracks, SORT_NATURAL | SORT_FLAG_CASE);
        jsonReponse($tracks);
        return;
    }

    // ---------------------------------------------------------------
    // /language
    // ---------------------------------------------------------------
    if ($segments[0] === 'language') {
        // GET /language -> liste des langages (tous les langages + ressources)
        if (count($segments) === 1) {
            if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
                erreur('Method not allowed', 405);
                return;
            }

            $pdo = baseDonnees();
            $resultat = $pdo->query('SELECT * FROM languages ORDER BY id ASC');
            $langues = [];
            while ($row = $resultat->fetch()) {
                $langues[] = langueDepuisLigne($row);
            }

            jsonReponse($langues);
            return;
        }

        // GET /language/{id} -> un langage
        if (count($segments) === 2) {
            if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
                erreur('Method not allowed', 405);
                return;
            }
            if (!ctype_digit($segments[1])) {
                erreur('Identifiant invalide', 400);
                return;
            }

            $pdo = baseDonnees();
            $requete = $pdo->prepare('SELECT * FROM languages WHERE id = :id');
            $requete->execute([':id' => (int) $segments[1]]);
            $langage = $requete->fetch();

            if (!$langage) {
                erreur('Langage introuvable', 404);
                return;
            }

            jsonReponse(langueDepuisLigne($langage));
            return;
        }

        // POST /language -> ajout d'un langage
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $donnees = json_decode(file_get_contents('php://input'), true);
            if (!is_array($donnees)) {
                erreur('Corps JSON invalide', 400);
                return;
            }

            $name = trim($donnees['name'] ?? '');
            if ($name === '') {
                erreur('Le champ "name" est obligatoire', 400);
                return;
            }

            $pdo = baseDonnees();
            $requete = $pdo->prepare(
                'INSERT INTO languages (name, label, description, logo, acronyme, points, alternatives)
                 VALUES (:name, :label, :description, :logo, :acronyme, :points, :alternatives)'
            );
            $requete->execute([
                ':name' => $name,
                ':label' => trim($donnees['label'] ?? $name),
                ':description' => $donnees['description'] ?? null,
                ':logo' => $donnees['logo'] ?? null,
                ':acronyme' => $donnees['acronyme'] ?? null,
                ':points' => (int) ($donnees['points'] ?? 1),
                ':alternatives' => json_encode($donnees['alternatives'] ?? []),
            ]);

            $nouvelId = (int) $pdo->lastInsertId();
            $requete = $pdo->prepare('SELECT * FROM languages WHERE id = :id');
            $requete->execute([':id' => $nouvelId]);
            $nouveauLangage = $requete->fetch();

            if (!$nouveauLangage) {
                erreur('Langage introuvable après ajout', 500);
                return;
            }

            jsonReponse(['message' => 'Langage ajouté', 'langage' => langueDepuisLigne($nouveauLangage)], 201);
            return;
        }

        erreur('Method not allowed', 405);
        return;
    }

    // ---------------------------------------------------------------
    // /users
    // ---------------------------------------------------------------
    if ($segments[0] === 'users') {
        // GET /users -> liste des utilisateurs
        if (count($segments) === 1) {
            if ($_SERVER['REQUEST_METHOD'] === 'GET') {
                $pdo = baseDonnees();
                $resultat = $pdo->query('SELECT id, nom, email, created_at FROM users ORDER BY id DESC');
                $utilisateurs = [];
                while ($row = $resultat->fetch()) {
                    $row['id'] = (int) $row['id'];
                    $utilisateurs[] = $row;
                }
                jsonReponse($utilisateurs);
                return;
            }

            // POST /users -> ajout d'un utilisateur
            if ($_SERVER['REQUEST_METHOD'] === 'POST') {
                $donnees = json_decode(file_get_contents('php://input'), true);
                if (!is_array($donnees)) {
                    erreur('Corps JSON invalide', 400);
                    return;
                }
                $nom = trim($donnees['nom'] ?? '');
                $email = trim($donnees['email'] ?? '');
                if ($nom === '' || $email === '') {
                    erreur('Les champs "nom" et "email" sont obligatoires', 400);
                    return;
                }

                $pdo = baseDonnees();
                $requete = $pdo->prepare('INSERT INTO users (nom, email) VALUES (:nom, :email)');
                $requete->execute([':nom' => $nom, ':email' => $email]);

                $nouvelId = (int) $pdo->lastInsertId();
                $requete = $pdo->prepare('SELECT id, nom, email, created_at FROM users WHERE id = :id');
                $requete->execute([':id' => $nouvelId]);
                $utilisateur = $requete->fetch();

                jsonReponse(['message' => 'Utilisateur ajouté', 'utilisateur' => $utilisateur ?: []], 201);
                return;
            }

            erreur('Method not allowed', 405);
            return;
        }

        erreur('Route introuvable', 404);
        return;
    }

    erreur('Route introuvable', 404);
} catch (Throwable $e) {
    jsonReponse(['error' => 'Erreur interne', 'message' => $e->getMessage()], 500);
}
