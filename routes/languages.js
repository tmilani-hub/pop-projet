const express = require("express");
const Language = require("../models/Language");

const router = express.Router();

// GET /api/languages
router.get("/", async (req, res) => {
  try {
    const languages = await Language.getAll();
    res.json(languages);
  } catch (error) {
    console.error("Erreur GET /api/languages :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// GET /api/languages/search?name=...
router.get("/search", async (req, res) => {
  try {
    const name = String(req.query.name || "").trim().toLowerCase();
    if (!name) {
      return res.status(400).json({ error: "Le paramètre name est requis" });
    }

    const language = await Language.search(name);
    if (!language) {
      return res.status(404).json({ error: "Langage non trouvé" });
    }

    res.json(language);
  } catch (error) {
    console.error("Erreur GET /api/languages/search :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
