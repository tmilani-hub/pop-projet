-- =============================================
-- POP CODE - Script de remplissage (seed)
-- À importer dans phpMyAdmin après pop_code.sql
-- Remplit les 27 langages et leurs alternatives.
-- Relançable : met à jour les langages existants (clé UNIQUE sur nom).
-- =============================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

USE pop_code;

-- ---------------------------------------------
-- Langages (27)
-- nom = réponse attendue, nom_affichage = affichage, logo = fichier dans uploads/logos
-- ---------------------------------------------
INSERT INTO langage (nom, nom_affichage, description, logo, points, actif) VALUES
('asm',           'Assembly',     'Langage de bas niveau proche du processeur, utilisé pour le contrôle précis du matériel.',                 'asm.png',           4, 1),
('bash',          'Bash',         'Interpréteur de commandes et langage de script largement utilisé sur les systèmes Unix/Linux.',             'bash.png',          2, 1),
('c',             'C',            'Langage bas niveau puissant, fondation de nombreux systèmes d''exploitation et logiciels.',                'c.png',             3, 1),
('c++',           'C++',          'Langage orienté objet et performant, extension du C, utilisé en jeux, systèmes et logiciels exigeants.',   'cpp.png',           3, 1),
('clojure',       'Clojure',      'Dialecte moderne de Lisp fonctionnel, exécuté sur la JVM, orienté simplicité et immutabilité.',            'clojure.png',       4, 1),
('c#',            'C#',           'Langage orienté objet de Microsoft, très utilisé pour .NET, Unity et les applications d''entreprise.',     'csharp.png',        2, 1),
('css',           'CSS',          'Langage de style utilisé pour mettre en forme et disposer les éléments HTML.',                             'css.png',           1, 1),
('dart',          'Dart',         'Langage optimisé pour les interfaces, notamment utilisé avec Flutter pour le mobile et le web.',            'dart.png',          2, 1),
('elixir',        'Elixir',       'Langage fonctionnel conçu pour des applications distribuées, tolérantes aux pannes et scalables.',         'elexir.png',        3, 1),
('go',            'Go',           'Langage créé par Google, simple et performant, adapté aux services réseau et au cloud.',                   'go.png',            2, 1),
('html5',         'HTML5',        'Langage de balisage utilisé pour structurer le contenu des pages web.',                                    'html5.png',         1, 1),
('java',          'Java',         'Langage orienté objet très utilisé pour les applications d''entreprise, Android et le backend.',           'java.png',          2, 1),
('js',            'JavaScript',   'Langage de programmation qui rend les pages web interactives côté navigateur et serveur.',                 'js.png',            2, 1),
('kotlin',        'Kotlin',       'Langage moderne et concis, officiellement recommandé pour le développement Android.',                     'kotlin.png',        2, 1),
('obj-c',         'Objective-C',  'Langage orienté objet utilisé historiquement pour les applications Apple avant Swift.',                    'objc.png',          3, 1),
('php',           'PHP',          'Langage de script côté serveur principalement utilisé pour créer des sites web dynamiques.',                'php.png',           2, 1),
('powershell',    'PowerShell',   'Shell et langage de script de Microsoft pour l''automatisation et l''administration système.',             'powershell.png',    3, 1),
('python',        'Python',       'Langage polyvalent, lisible et populaire pour le web, la data, l''automatisation et l''IA.',               'python.png',        2, 1),
('r',             'R',            'Langage et environnement dédiés aux statistiques, à l''analyse de données et à la visualisation.',          'r.png',             3, 1),
('ruby',          'Ruby',         'Langage dynamique et élégant, connu pour sa lisibilité et le framework Ruby on Rails.',                    'ruby.png',          2, 1),
('rust',          'Rust',         'Langage système axé sur la performance et la sécurité mémoire sans ramasse-miettes.',                      'rust.png',          3, 1),
('scala',         'Scala',        'Langage combinant programmation objet et fonctionnelle, souvent utilisé avec la JVM.',                     'scala.png',         3, 1),
('sql',           'SQL',          'Langage standard pour interroger, manipuler et gérer des bases de données relationnelles.',                'sql.png',           1, 1),
('swift',         'Swift',        'Langage moderne créé par Apple pour développer des applications iOS, macOS et plus.',                      'swift.png',         2, 1),
('typescript',    'TypeScript',   'Sur-ensemble typé de JavaScript qui améliore la fiabilité et la maintenance du code.',                     'typescript.png',    2, 1),
('visual basic',  'Visual Basic', 'Langage de programmation de Microsoft, connu pour sa syntaxe accessible et son usage dans l''écosystème .NET et Office.', 'vb.png', 3, 1),
('webassembly',   'WebAssembly',  'Format binaire et cible de compilation permettant d''exécuter du code performant dans le navigateur.',     'weba.png',          3, 1)
ON DUPLICATE KEY UPDATE
  nom_affichage = VALUES(nom_affichage),
  description   = VALUES(description),
  logo          = VALUES(logo),
  points        = VALUES(points),
  actif         = VALUES(actif);

-- ---------------------------------------------
-- Alternatives (réponses acceptées)
-- ---------------------------------------------
INSERT INTO alternative (id_langage, valeur)
SELECT l.id_langage, v.valeur
FROM (
  SELECT 'asm'          AS nom, 'assembly'    AS valeur UNION ALL
  SELECT 'bash',                'sh'                   UNION ALL
  SELECT 'bash',                'shell'                UNION ALL
  SELECT 'c++',                 'cpp'                  UNION ALL
  SELECT 'clojure',             'clj'                  UNION ALL
  SELECT 'c#',                  'csharp'               UNION ALL
  SELECT 'c#',                  'cs'                   UNION ALL
  SELECT 'elixir',              'ex'                   UNION ALL
  SELECT 'go',                  'golang'               UNION ALL
  SELECT 'html5',               'html'                 UNION ALL
  SELECT 'js',                  'javascript'           UNION ALL
  SELECT 'kotlin',              'kt'                   UNION ALL
  SELECT 'obj-c',               'objc'                 UNION ALL
  SELECT 'obj-c',               'objective-c'           UNION ALL
  SELECT 'obj-c',               'objective c'          UNION ALL
  SELECT 'powershell',          'ps'                   UNION ALL
  SELECT 'powershell',          'ps1'                  UNION ALL
  SELECT 'powershell',          'pwsh'                 UNION ALL
  SELECT 'python',              'py'                   UNION ALL
  SELECT 'ruby',                'rb'                   UNION ALL
  SELECT 'rust',                'rs'                   UNION ALL
  SELECT 'typescript',          'ts'                   UNION ALL
  SELECT 'visual basic',        'vb'                   UNION ALL
  SELECT 'visual basic',        'vba'                  UNION ALL
  SELECT 'visual basic',        'vb.net'               UNION ALL
  SELECT 'webassembly',         'wasm'
) AS v
JOIN langage l ON l.nom = v.nom
ON DUPLICATE KEY UPDATE valeur = VALUES(valeur);

SET FOREIGN_KEY_CHECKS = 1;

-- Vérification rapide
SELECT COUNT(*) AS nb_langages FROM langage;
SELECT COUNT(*) AS nb_alternatives FROM alternative;
