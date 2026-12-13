const { crearApp } = require('./app');

const puerto = Number(process.env.PORT) || 3000;
const app = crearApp();

app.listen(puerto, '0.0.0.0', () => {
  console.log(`Servidor en http://0.0.0.0:${puerto}`);
});
