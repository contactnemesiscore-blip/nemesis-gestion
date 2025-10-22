// server.js
const express = require("express");
const http = require("http");
const app = express();
const PORT = process.env.PORT || 3000;

// Route principale
app.get("/", (req, res) => {
  res.send("Bot Nemesis Gestion est en ligne ✅");
});

// Serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur en ligne sur le port ${PORT}`);
});

// Ping automatique pour rester actif
setInterval(() => {
  http.get(`http://localhost:${PORT}`);
  console.log("🔄 Ping automatique effectué");
}, 5 * 60 * 1000); // toutes les 5 minutes
