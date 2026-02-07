const express = require('express');
const router = express.Router();
const db = require('../db');

// Registrar una venta
router.post('/', (req, res) => {
  const { producto_id, cantidad, total, comprador, correo } = req.body;
  const sql = 'INSERT INTO ventas (producto_id, cantidad, total, comprador, correo) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [producto_id, cantidad, total, comprador, correo], (err) => {
    if (err) return res.status(500).json({ error: 'Error al registrar venta' });
    res.status(201).json({ message: 'Venta registrada' });
  });
});

// Ver ventas (admin)
router.get('/', (req, res) => {
  const sql = `
    SELECT v.*, p.nombre AS producto 
    FROM ventas v 
    JOIN productos p ON v.producto_id = p.id 
    ORDER BY v.fecha DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener ventas' });
    res.json(results);
  });
});

module.exports = router;
