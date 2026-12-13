const express = require('express');
const path = require('path');

function obtenerMensaje() {
  return 'Hola Mundo';
}

function crearApp() {
  const app = express();

  app.get('/api/mensaje', (_req, res) => {
    res.json({ mensaje: obtenerMensaje() });
  });

  app.get('/salud', (_req, res) => {
    res.json({ estado: 'ok' });
  });

  app.use(express.static(path.join(__dirname, '..', 'public')));

  return app;
}

module.exports = { obtenerMensaje, crearApp };
