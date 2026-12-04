const db = require("../config/database");

class Language {
  // AFFICHER tous les langages actifs
  static async getAll() {
    const [rows] = await db.execute(
      "SELECT * FROM langage WHERE actif = TRUE ORDER BY nom",
    );
    return rows;
  }

  // RECHERCHER un langage par nom ou alternative
  static async search(name) {
    const [rows] = await db.execute(
      `SELECT DISTINCT l.*
             FROM langage l
             LEFT JOIN alternative a ON l.id_langage = a.id_langage
             WHERE l.actif = TRUE
             AND (l.nom = ? OR a.valeur = ?)`,
      [name, name],
    );
    return rows[0] || null;
  }

  // AJOUTER un langage
  static async create(language) {
    const [result] = await db.execute(
      `INSERT INTO langage
            (nom, nom_affichage, description, logo, points)
            VALUES (?, ?, ?, ?, ?)`,
      [
        language.nom,
        language.nom_affichage,
        language.description,
        language.logo,
        language.points,
      ],
    );

    return result.insertId;
  }

  // MODIFIER un langage
  static async update(id, language) {
    const [result] = await db.execute(
      `UPDATE langage
             SET nom = ?,
                 nom_affichage = ?,
                 description = ?,
                 logo = ?,
                 points = ?
             WHERE id_langage = ?`,
      [
        language.nom,
        language.nom_affichage,
        language.description,
        language.logo,
        language.points,
        id,
      ],
    );

    return result.affectedRows;
  }

  // ACTIVER / DÉSACTIVER un langage
  static async setActive(id, actif) {
    const [result] = await db.execute(
      "UPDATE langage SET actif = ? WHERE id_langage = ?",
      [actif, id],
    );

    return result.affectedRows;
  }

  // SUPPRIMER un langage
  static async delete(id) {
    const [result] = await db.execute(
      "DELETE FROM langage WHERE id_langage = ?",
      [id],
    );

    return result.affectedRows;
  }
}

module.exports = Language;
