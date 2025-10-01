const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Listar todos os produtos
router.get("/", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Buscar produto por ID
router.get("/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!row) return res.status(404).json({ erro: "Produto não encontrado" });
    res.json(row);
  });
});

// Criar novo produto
router.post("/", (req, res) => {
  const { name, price, quantity } = req.body;
  db.run(
    "INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)",
    [name, price, quantity],
    function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      res.status(201).json({ id: this.lastID, name, price, quantity });
    }
  );
});

// Atualizar produto
router.put("/:id", (req, res) => {
  const { name, price, quantity } = req.body;
  const id = req.params.id;
  db.run(
    "UPDATE products SET name = ?, price = ?, quantity = ? WHERE id = ?",
    [name, price, quantity, id],
    function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Produto não encontrado" });
      res.json({ id, name, price, quantity });
    }
  );
});

// Deletar produto
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM products WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ erro: err.message });
    if (this.changes === 0) return res.status(404).json({ erro: "Produto não encontrado" });
    res.status(204).send();
  });
});

module.exports = router;
