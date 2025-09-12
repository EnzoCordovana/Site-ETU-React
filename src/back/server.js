import fs from "fs";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

const liens = JSON.parse(fs.readFileSync("src/back/data/liens.json", "utf8"));
const cours = JSON.parse(fs.readFileSync("src/back/data/cours.json", "utf8"));
const logiciels = JSON.parse(fs.readFileSync("src/back/data/logiciels.json", "utf8"));

const PORT = 5000;

// Pour les cours des professeur
app.get("/api/cours", (req, res) => {
  res.json(cours);
});

app.get("/api/cours/:name", (req, res) => {
  const unCours = cours.find(l => l.name.toLowerCase() === req.params.name.toLowerCase());
  if (unCours) {
    res.json(unCours);
  } else {
    res.status(404).json({ error: "Cours non trouvé" });
  }
});


// Pour les logiciels utiles
app.get("/api/logiciels", (req, res) => {
  res.json(logiciels);
});

app.get("/api/logiciels/:name", (req, res) => {
  const logiciel = logiciels.find(l => l.name.toLowerCase() === req.params.name.toLowerCase());
  if (logiciel) {
    res.json(logiciel);
  } else {
    res.status(404).json({ error: "Logiciel non trouvé" });
  }
});


// Pour les liens utiles
app.get("/api/liens", (req, res) => {
  res.json(liens);
});

app.get("/api/liens/:name", (req, res) => {
  const lien = liens.find(l => l.name.toLowerCase() === req.params.name.toLowerCase());
  if (lien) {
    res.json(lien);
  } else {
    res.status(404).json({ error: "Lien non trouvé" });
  }
});

app.listen(PORT, () => console.log(`API dispo sur http://localhost:${PORT}`));
