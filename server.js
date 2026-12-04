const express = require("express");
const path = require("path");
const db = require("./config/database");
require("dotenv").config();

const app = express();

const languageRoutes = require("./routes/languages");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/languages", languageRoutes);

app.get("/", (req, res) => {
  res.send("POP CODE API fonctionne !");
});

async function startServer() {
  try {
    const connection = await db.getConnection();

    console.log("Connexion MySQL réussie !");

    connection.release();

    app.listen(process.env.PORT || 3000, () => {
      console.log("Serveur lancé sur http://localhost:3000");
    });
  } catch (error) {
    console.error("Erreur MySQL :", error);
    process.exitCode = 1;
  }
}

startServer();
