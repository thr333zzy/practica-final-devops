# Practica final DevOps CI/CD

Aplicacion web **Hola Mundo** en Node.js. Al hacer push a `main`, GitHub Actions instala las dependencias, ejecuta la prueba unitaria, sube la imagen a Docker Hub y publica la aplicacion.

Produccion: https://thr333zzy-practica-final.surge.sh

## Ejecutar en local

```bash
npm ci
npm start
```

Abre http://localhost:3000

## Prueba unitaria

```bash
npm test
```

## Docker

```bash
docker build -t practica-final-devops .
docker run --rm -p 3000:3000 practica-final-devops
```

## Secretos del repositorio

En GitHub, Settings, Secrets and variables, Actions:

| Secreto | Uso |
| --- | --- |
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Access token de Docker Hub (no la contrasena) |
| `SURGE_TOKEN` | Token para publicar en surge.sh |

La imagen queda en `docker.io/<usuario>/practica-final-devops:latest`.
