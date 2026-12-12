# ATOM: Misión Marte 3D — Backend

Servidor de la API del juego ATOM. Hecho con Node.js y Express.
Recibe y guarda los puntajes finales; el juego en sí vive en el
repositorio `atom-frontend`.

## Ejecutar

```powershell
npm.cmd install
npm.cmd start
```

Queda escuchando en http://localhost:3000
Si el puerto está ocupado: `$env:PORT=3004; npm.cmd start`

## Endpoints

- `GET /api/health` — responde `{ "status": "ok" }`.
- `POST /api/results` — guarda un resultado. Cuerpo JSON:
  `{ "score": 0-2000, "mission": 5 }`. Responde `{ "saved": true }`
  o error 400 si el resultado no es válido.

Los resultados se guardan en `data/results.json` (se conservan los
últimos 100). Esa carpeta no se sube al repositorio.

La API acepta peticiones desde cualquier origen (CORS abierto) para que
el frontend pueda consumirla desde su propio servidor.
