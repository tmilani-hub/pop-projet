const db = require("../config/database");

class Admin {
  static async findByEmail(email) {
    const [rows] = await db.execute(
      "SELECT id_administrateur, email, mot_de_passe FROM administrateur WHERE email = ?",
      [email],
    );
    return rows[0] || null;
  }
}

module.exports = Admin;
