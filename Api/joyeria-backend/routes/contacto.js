const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const sql = 'INSERT INTO contacto (nombre, correo, mensaje) VALUES (?, ?, ?)';
  db.query(sql, [nombre, correo, mensaje], (err, result) => {
    if (err) {
      console.error('❌ Error al guardar en la base de datos:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }

    res.status(201).json({ message: 'Mensaje guardado con éxito' });
  });
});

module.exports = router;
