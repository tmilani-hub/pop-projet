-- =============================================
-- POP CODE - Script de création de la base
-- Recrée toute la base. Relançable sans erreur.
-- =============================================

SET FOREIGN_KEY_CHECKS = 0;

DROP DATABASE IF EXISTS pop_code;
CREATE DATABASE pop_code
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pop_code;

-- ---------------------------------------------
-- Table : administrateur
-- ---------------------------------------------
DROP TABLE IF EXISTS administrateur;
CREATE TABLE administrateur (
  id_administrateur INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email             VARCHAR(190) NOT NULL,
  mot_de_passe      VARCHAR(255) NOT NULL,
  PRIMARY KEY (id_administrateur),
  UNIQUE KEY uk_administrateur_email (email)
) ENGINE=InnoDB;

-- ---------------------------------------------
-- Table : langage
-- ---------------------------------------------
DROP TABLE IF EXISTS langage;
CREATE TABLE langage (
  id_langage    INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  nom           VARCHAR(100)  NOT NULL COMMENT 'Nom attendu comme réponse',
  nom_affichage VARCHAR(100)  NOT NULL COMMENT 'Nom affiché au joueur',
  description   TEXT          NOT NULL,
  logo          VARCHAR(255)  NOT NULL COMMENT 'Nom du fichier logo',
  points        INT UNSIGNED  NOT NULL DEFAULT 1,
  actif         TINYINT(1)    NOT NULL DEFAULT 1,
  PRIMARY KEY (id_langage),
  UNIQUE KEY uk_langage_nom (nom),
  CONSTRAINT chk_langage_points CHECK (points > 0)
) ENGINE=InnoDB;

-- ---------------------------------------------
-- Table : alternative
-- Réponses alternatives acceptées pour un langage
-- ---------------------------------------------
DROP TABLE IF EXISTS alternative;
CREATE TABLE alternative (
  id_alternative INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_langage     INT UNSIGNED NOT NULL,
  valeur         VARCHAR(100) NOT NULL,
  PRIMARY KEY (id_alternative),
  UNIQUE KEY uk_alternative_valeur (valeur),
  KEY idx_alternative_langage (id_langage),
  CONSTRAINT fk_alternative_langage
    FOREIGN KEY (id_langage) REFERENCES langage (id_langage)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------
-- Table : partie
-- ---------------------------------------------
DROP TABLE IF EXISTS partie;
CREATE TABLE partie (
  id_partie    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  pseudo       VARCHAR(50)  NOT NULL,
  total_points INT UNSIGNED NOT NULL DEFAULT 0,
  nb_erreurs   INT UNSIGNED NOT NULL DEFAULT 0,
  gagnee       TINYINT(1)   NOT NULL DEFAULT 0,
  date_debut   DATETIME     NOT NULL,
  date_fin     DATETIME     NOT NULL,
  PRIMARY KEY (id_partie),
  KEY idx_partie_top (gagnee, total_points, date_fin)
) ENGINE=InnoDB;

-- ---------------------------------------------
-- Table : partie_langage
-- Langages trouvés pendant une partie (liaison N:N)
-- ---------------------------------------------
DROP TABLE IF EXISTS partie_langage;
CREATE TABLE partie_langage (
  id_partie       INT UNSIGNED NOT NULL,
  id_langage      INT UNSIGNED NOT NULL,
  date_trouvaille DATETIME     NOT NULL,
  PRIMARY KEY (id_partie, id_langage),
  KEY idx_partie_langage_langage (id_langage),
  CONSTRAINT fk_partie_langage_partie
    FOREIGN KEY (id_partie) REFERENCES partie (id_partie)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_partie_langage_langage
    FOREIGN KEY (id_langage) REFERENCES langage (id_langage)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------
-- Compte admin de test
-- Email : admin@popcode.local
-- Mot de passe : admin123 (bcrypt, cost 10)
-- ---------------------------------------------
INSERT INTO administrateur (email, mot_de_passe)
VALUES ('admin@popcode.local', '$2b$10$R1ysxfd26rEhxMGC4o7ZyeDqai2zzOxT3PmxKtS8kao.lfI/Dt1Oq');
