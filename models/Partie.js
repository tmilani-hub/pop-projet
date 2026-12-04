const db = require("../config/database");

class Partie {
  static async create(partie) {
    const [result] = await db.execute(
      `INSERT INTO partie
        (pseudo, total_points, nb_erreurs, gagnee, date_debut, date_fin)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        partie.pseudo,
        partie.total_points,
        partie.nb_erreurs,
        partie.gagnee ? 1 : 0,
        partie.date_debut,
        partie.date_fin,
      ],
    );
    return result.insertId;
  }

  static async addLangage(idPartie, idLangage, dateTrouvaille) {
    await db.execute(
      `INSERT INTO partie_langage (id_partie, id_langage, date_trouvaille)
       VALUES (?, ?, ?)`,
      [idPartie, idLangage, dateTrouvaille],
    );
  }

  static async getTop(limit = 10) {
    const safeLimit = Math.max(1, Math.min(100, Number(limit) || 10));
    const [rows] = await db.query(
      `SELECT id_partie, pseudo, total_points, nb_erreurs, gagnee, date_debut, date_fin
       FROM partie
       ORDER BY total_points DESC, date_fin ASC
       LIMIT ${safeLimit}`,
    );
    return rows;
  }

  static async getStats() {
    const [[totals]] = await db.execute(
      `SELECT
         COUNT(*) AS parties_jouees,
         SUM(CASE WHEN gagnee = 1 THEN 1 ELSE 0 END) AS parties_gagnees
       FROM partie`,
    );

    const [leastFound] = await db.execute(
      `SELECT l.id_langage, l.nom_affichage, l.logo,
              COUNT(pl.id_langage) AS nb_trouvailles
       FROM langage l
       LEFT JOIN partie_langage pl ON pl.id_langage = l.id_langage
       WHERE l.actif = 1
       GROUP BY l.id_langage, l.nom_affichage, l.logo
       ORDER BY nb_trouvailles ASC, l.nom_affichage ASC
       LIMIT 5`,
    );

    const played = Number(totals.parties_jouees || 0);
    const won = Number(totals.parties_gagnees || 0);

    return {
      parties_jouees: played,
      taux_victoire: played > 0 ? Math.round((won / played) * 100) : 0,
      langages_moins_trouves: leastFound,
    };
  }
}

module.exports = Partie;
