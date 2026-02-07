const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const contactoRoutes = require('./routes/contacto');
const productoRoutes = require('./routes/productos');
const ventaRoutes = require('./routes/ventas');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// Rutas
app.use('/api/contacto', contactoRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/ventas', ventaRoutes);


const PORT = 3306;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
