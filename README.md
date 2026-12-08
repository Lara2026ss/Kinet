# Kinet

Diario de entrenamiento, calculadora interactiva de discos por lado, mapa de progreso, explorador de gimnasios con Google Maps y grupos reales con publicación de marcas, encuestas y fotos.

Repositorio oficial: `https://github.com/Lara2026ss/Kinet`

## Desarrollo local

Requisitos: Node.js `>=24 <25` y npm.

```bash
npm ci
npm run dev
```

Comandos disponibles:

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Variables de entorno (`.env.local` / Render)

Consulta `.env.example` para ver las variables soportadas:

- `NEXT_PUBLIC_APP_URL`: URL pública (en Render se detecta automáticamente vía `RENDER_EXTERNAL_URL` o headers `x-forwarded-*`).
- `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`: credenciales OAuth 2.0 de Google Cloud Console (`https://<tu-app>.onrender.com/api/auth/google/callback`).
- `KINET_DATA_DIR`: ruta opcional para persistencia en servidor (por defecto `./data`, o `/var/data` si conectas un Persistent Disk en Render).

## Despliegue automático en Render

El repositorio incluye `render.yaml` listo para Blueprint / Web Service en Render (`autoDeploy: true`, `healthCheckPath: /api/health`). Al conectar `https://github.com/Lara2026ss/Kinet` en Render, cada `git push` a `main` actualiza la app automáticamente.
