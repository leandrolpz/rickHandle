import express from "express";

const router = express.Router();
const API_BASE = "https://rickandmortyapi.com/api";

// Home - lista personagens
router.get("/", async (req, res) => {
  const response = await fetch(`${API_BASE}/character`);
  const data = await response.json();
  res.render("index", { title: "Personagens", characters: data.results });
});

// Episódio - detalhes
router.get("/episodio/:id", async (req, res) => {
  const response = await fetch(`${API_BASE}/episode/${req.params.id}`);
  const data = await response.json();
  res.render("episodio", { title: data.name, episodio: data });
});

// Localização - detalhes
router.get("/localizacao/:id", async (req, res) => {
  const response = await fetch(`${API_BASE}/location/${req.params.id}`);
  const data = await response.json();
  res.render("localizacao", { title: data.name, localizacao: data });
});

export default router;