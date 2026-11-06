# ALVRYX

Sitio web de ALVRYX construido con Next.js App Router. El repositorio incluye páginas públicas, un catálogo de productos y proyectos, documentación, una demostración tipográfica y el archivo ZIP de Cold-Gas Lab.

## Desarrollo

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
npm run test:pipeline
```

## Estructura

- `src/app/`: rutas públicas, APIs y páginas de cuenta.
- `src/components/`: navegación, marca, interfaces y experiencias interactivas.
- `src/data/ecosystemData.ts`: contenido del catálogo y artículos.
- `public/brand/`: recursos de marca aprobados.
- `public/downloads/cold-gas-lab.zip`: único archivo de producto localizado en este repositorio.
- `docs/`: notas de proyecto y revisión legal pendiente.
- `research/`: fuentes y resultados de investigación; los hallazgos no verificados están identificados como tales.

## Servicios y límites conocidos

- El sitio usa fuentes Next.js locales con `next/font/google` durante el build.
- El ZIP de Cold-Gas Lab se sirve desde `/api/download/cold-gas-lab`. Su SHA-256 debe calcularse de nuevo si cambia el archivo.
- La autenticación actual usa mapas en memoria en el servidor. Las cuentas, sesiones y tokens de recuperación no son persistentes; el sitio no está integrado con Firebase Authentication.
- El endpoint de soporte valida el formulario y devuelve un folio temporal, pero no almacena ni envía el reporte.
- ALVRYX MCP Suite aparece en el catálogo y la documentación, pero su código de servidor y su paquete no están incluidos aquí. Sus capacidades publicadas requieren verificación.
- Las páginas de privacidad y términos son borradores informativos. Requieren datos del operador y revisión legal antes de considerarse documentos finales.

## Configuración

La configuración de despliegue se encuentra en `render.yaml` y `next.config.ts`. Las variables de autenticación administrativa se leen en el servidor desde `ALVRYX_ADMIN_EMAIL` y `ALVRYX_ADMIN_PASSWORD`. No guardes credenciales en el repositorio.

Consulta `docs/project/ALVRYX_REBUILD_STATE.md` para el estado auditado, y `docs/legal/LEGAL_REVIEW_REQUIRED.md` para los pendientes legales y de privacidad.
