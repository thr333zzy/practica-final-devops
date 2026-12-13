const test = require('node:test');
const assert = require('node:assert/strict');
const { obtenerMensaje, crearApp } = require('../src/app');

test('obtenerMensaje devuelve Hola Mundo', () => {
  assert.equal(obtenerMensaje(), 'Hola Mundo');
});

test('GET /api/mensaje responde el saludo', async () => {
  const app = crearApp();
  const server = await new Promise((resolve) => {
    const instancia = app.listen(0, '127.0.0.1', () => resolve(instancia));
  });

  try {
    const { port } = server.address();
    const respuesta = await fetch(`http://127.0.0.1:${port}/api/mensaje`);
    const cuerpo = await respuesta.json();

    assert.equal(respuesta.status, 200);
    assert.equal(cuerpo.mensaje, 'Hola Mundo');
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test('GET / muestra la pagina Hola Mundo', async () => {
  const app = crearApp();
  const server = await new Promise((resolve) => {
    const instancia = app.listen(0, '127.0.0.1', () => resolve(instancia));
  });

  try {
    const { port } = server.address();
    const respuesta = await fetch(`http://127.0.0.1:${port}/`);
    const html = await respuesta.text();

    assert.equal(respuesta.status, 200);
    assert.match(html, /Hola Mundo/);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
