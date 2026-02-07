const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los productos
router.get('/', (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener productos' });
    res.json(results);
  });
});

// Crear un nuevo producto
router.post('/', (req, res) => {
  const { nombre, descripcion, precio, imagen_url, categoria } = req.body;
  const sql = 'INSERT INTO productos (nombre, descripcion, precio, imagen_url, categoria) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [nombre, descripcion, precio, imagen_url, categoria], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al crear producto' });
    res.status(201).json({ message: 'Producto creado' });
  });
});

// Actualizar producto
router.put('/:id', (req, res) => {
  const { nombre, descripcion, precio, imagen_url, categoria } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, imagen_url = ?, categoria = ? WHERE id = ?';
  db.query(sql, [nombre, descripcion, precio, imagen_url, categoria, id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar producto' });
    res.json({ message: 'Producto actualizado' });
  });
});

// Eliminar producto
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM productos WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error al eliminar producto' });
    res.json({ message: 'Producto eliminado' });
  });
});

module.exports = router;
