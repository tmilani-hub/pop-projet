-- ============================================================
-- POP-CODE — Base de données
-- Stack : WAMP64 (Apache + MySQL / MariaDB) + phpMyAdmin
-- ============================================================

CREATE DATABASE IF NOT EXISTS pop_code
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE pop_code;

CREATE TABLE IF NOT EXISTS languages (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    label VARCHAR(100) NOT NULL,
    description TEXT NULL,
    logo VARCHAR(255) NULL,
    acronyme VARCHAR(20) NULL,
    points INT NOT NULL DEFAULT 1,
    alternatives JSON NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_languages_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- Langages de programmation (ressources du jeu)
-- ---------------------------------------------------------
INSERT INTO languages (id, name, label, description, logo, acronyme, points, alternatives) VALUES
(1,  'html',        'HTML',          'Langage de balisage utilisé pour structurer le contenu des pages web.', '../assets/logo/11.png', NULL,        1, '[]'),
(2,  'javascript',  'JavaScript',    'Langage de script principalement utilisé pour rendre les pages web interactives.', '../assets/logo/13.png', 'js',  1, '["js"]'),
(3,  'css',          'CSS',           'Langage de feuilles de style permettant de mettre en forme et styliser le web.', '../assets/logo/7.png',  NULL,   1, '[]'),
(4,  'python',      'Python',        'Langage polyvalent reconnu pour sa lisibilité, utilisé en web, data et IA.', '../assets/logo/18.png', 'py',   1, '["py"]'),
(5,  'java',         'Java',          'Langage orienté objet compilé vers bytecode, très présent en entreprise et sur Android.', '../assets/logo/12.png', NULL, 1, '[]'),
(6,  'bash',         'Bash',          'Interpréteur de commandes et langage de script utilisé sur les systèmes Unix et Linux.', '../assets/logo/2.png', NULL,  2, '[]'),
(7,  'powershell',  'PowerShell',    'Shell et langage de script orienté objets développé par Microsoft pour l administration.', '../assets/logo/17.png', 'ps',  2, '["ps"]'),
(8,  'php',          'PHP',           'Langage de script côté serveur conçu principalement pour le développement web.', '../assets/logo/16.png', NULL,  1, '[]'),
(9,  'typescript',  'TypeScript',    'Surensemble de JavaScript ajoutant le typage statique pour sécuriser les grands projets.', '../assets/logo/25.png', 'ts',  2, '["ts"]'),
(10, 'c',            'C',             'Langage compilé bas niveau et performant, très utilisé pour les systèmes et l embarqué.', '../assets/logo/3.png', NULL,   1, '[]'),
(11, 'objective-c', 'Objective-C',   'Langage orienté objet historiquement utilisé pour les applications macOS et iOS.', '../assets/logo/15.png', 'objc', 3, '["objc"]'),
(12, 'ruby',         'Ruby',          'Langage orienté objet dynamique, connu pour sa syntaxe expressive et Ruby on Rails.', '../assets/logo/20.png', 'rb',  2, '["rb"]'),
(13, 'go',           'Go',            'Langage compilé conçu par Google pour la simplicité, la concurrence et les services cloud.', '../assets/logo/10.png', 'golang', 2, '["golang"]'),
(14, 'assembly',    'Assembly',      'Langage d assemblage très proche du langage machine et de l architecture du processeur.', '../assets/logo/1.png', 'asm', 3, '["asm"]'),
(15, 'swift',        'Swift',         'Langage moderne développé par Apple pour créer les applications iOS, macOS, watchOS et tvOS.', '../assets/logo/24.png', NULL,  2, '[]'),
(16, 'kotlin',       'Kotlin',        'Langage moderne interopérable avec Java, privilégié pour le développement Android.', '../assets/logo/14.png', 'kt',  2, '["kt"]'),
(17, 'r',            'R',             'Langage et environnement dédié aux statistiques, à l analyse de données et à la visualisation.', '../assets/logo/19.png', NULL,  2, '[]'),
(18, 'vba',          'VBA',           'Visual Basic for Applications, utilisé pour automatiser des tâches dans Microsoft Office.', '../assets/logo/26.png', NULL,  3, '[]'),
(19, 'scala',        'Scala',         'Langage sur la JVM combinant programmation orientée objet et programmation fonctionnelle.', '../assets/logo/22.png', NULL,  3, '[]'),
(20, 'rust',         'Rust',          'Langage système axé sur la performance et la sécurité mémoire sans ramasse-miettes.', '../assets/logo/21.png', 'rs',  2, '["rs"]'),
(21, 'dart',         'Dart',          'Langage développé par Google, principalement utilisé avec Flutter pour des apps multiplateformes.', '../assets/logo/8.png', NULL,  3, '[]'),
(22, 'elixir',       'Elixir',        'Langage fonctionnel sur la machine virtuelle Erlang, taillé pour la haute disponibilité.', '../assets/logo/9.png', 'ex',  3, '["ex"]'),
(23, 'clojure',      'Clojure',       'Dialecte moderne de Lisp fonctionnel exécuté notamment sur la JVM.', '../assets/logo/5.png', 'clj',  3, '["clj"]'),
(24, 'webassembly', 'WebAssembly',   'Format binaire portable permettant d exécuter du code haute performance dans le navigateur.', '../assets/logo/27.png', 'wasm', 3, '["wasm"]'),
(25, 'sql',          'SQL',           'Langage standardisé pour interroger, manipuler et gérer les bases de données relationnelles.', '../assets/logo/23.png', NULL,  1, '[]');

-- ---------------------------------------------------------
-- Utilisateurs (sauvegardes / comptes)
-- ---------------------------------------------------------
INSERT INTO users (nom, email) VALUES
('jambo', 'jambo@example.com');
