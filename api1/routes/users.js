const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Listar todos os usuários
router.get("/", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Buscar usuário por ID
router.get("/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM users WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!row) return res.status(404).json({ erro: "Usuário não encontrado" });
    res.json(row);
  });
});

// Criar novo usuário
router.post("/", (req, res) => {
  const { name, password, role } = req.body;
  db.run(
    "INSERT INTO users (name, password, role) VALUES (?, ?, ?)",
    [name, password, role || "user"],
    function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json({ id: this.lastID, name, role: role || "user" });
    }
  );
});

// Atualizar usuário
router.put("/:id", (req, res) => {
  const { name, password, role } = req.body;
  const id = req.params.id;
  db.run(
    "UPDATE users SET name = ?, password = ?, role = ? WHERE id = ?",
    [name, password, role, id],
    function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Usuário não encontrado" });
      res.json({ id, name, role });
    }
  );
});

// Deletar usuário
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM users WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ erro: "Usuário não encontrado" });
    res.status(204).send();
  });
});

module.exports = router;
