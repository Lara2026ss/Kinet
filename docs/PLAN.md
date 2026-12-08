# ALVRYX — Plan Maestro de Ejecución (`/goal`)

**Fecha:** 2026-12-06  
**Repositorio activo:** `Lara2026ss/Alvryx` (checkout local verificado: `C:\Users\mauri\.gemini\antigravity\scratch\nexora`, rama `codex/alvryx-from-scratch`).  
**Regla de alcance:** Ninguna edición fuera de `Lara2026ss/Alvryx`. Se preserva intacto el logo oficial en `public/brand/` y la lógica funcional existente de APIs/auth/descargas.

---

## 1. Auditoría Real del Repositorio y Herramientas (Fase 1)

### Stack y Estado Técnico Verificado
- **Framework:** Next.js `16.4.3` (App Router) + React `19.3.1` + TypeScript `5.7.3`
- **Estilos y Motion:** Tailwind CSS `3.4.17` + `motion` `12.0.0` + `lucide-react` `0.474.0` + `zod` `4.6.7`
- **Verificación base:** `npm run typecheck` (`tsc --noEmit`) = EXIT 0; `npm run lint` (`eslint .`) = EXIT 0.
- **Activos oficiales verificados:** `public/brand/alvryx-official-horizontal.png`, `alvryx-official-horizontal-darkbg.png`, `alvryx-official-mark.png`, `alvryx-official-circle-badge.png`, más renders 3D de Blender 5.3 (`alvryx-3d-hero.png/.webp`, `alvryx-3d-emblem.png/.webp`, `public/brand/blender/alvryx-brand-3d.blend`).
- **Backend / Auth / Storage:**
  - `src/lib/server/auth.ts`: Autenticación en memoria en servidor con PBKDF2 (100k iteraciones, SHA-512), cookie HTTP-Only `alvryx_session` y rate-limiting por IP/correo. No conectada todavía a Firebase Auth persistente ni SMTP real.
  - `src/components/account/ProfileAvatarManager.tsx`: Validación MIME + magic bytes (`PNG/JPEG/WebP` <= 2 MB), recorte cuadrado en `<canvas>` y vista previa en `localStorage` declarada explícitamente como **SOLO VISTA PREVIA LOCAL**.
  - Sin secretos expuestos en cliente.

### Disponibilidad Real de Herramientas
| Herramienta | Estado | Evidencia |
|---|---|---|
| Terminal Windows 11 (PowerShell 5.1) | Disponible | Node `v26.13.0`, npm `11.20.0`, Python `3.12` |
| Navegador Antigravity (`browser` subagent) | Disponible | Listo para sesión X y QA multi-viewport |
| Figma MCP (`figma_figma`) | Conectado | Usuario `ml.lara.cmdx@gmail.com` (`tier: starter`, `seat: View`, `code_layers_enabled: true`) |
| Blender (`Zalvryx_Studio` MCP) | Disponible | Blender `5.3.0.0 (Microsoft Store)` detectado |
| `git` / `gh` CLI en PATH | No encontrado en PATH | Cambios gestionados directamente en el árbol de trabajo local de `Lara2026ss/Alvryx` |
| Skills maestros | Activos | `agent-os-master`, `frontend-design-master`, `anti-slop-quality-master`, `motion-animation-master`, `engineering-lifecycle-master`, `modern-web-guidance` |

---

## 2. Brechas Detectadas vs. Leyes de Arquitectura

1. **Artefactos documentales faltantes:** `docs/research/x-batch-1..3.json`, `docs/research/platform-patterns.md`, `docs/DESIGN_CONTRACT.md`, `docs/DESIGN_TOKENS.json`, `docs/QA_REPORT.md`.
2. **Coreografía de movimiento real (`src/motion/**`):** `src/app/page.tsx` carece de reveals por `clip-path`/máscara, interacciones ligadas al scroll, microestados táctiles calibrados y `prefers-reduced-motion` transversal.
3. **Diferenciación compositiva en Home:** Las secciones 3 (Divisiones) y 7 (Productos) repiten el mismo patrón tabular de 12 columnas con divisores horizontales. Cada sección y división debe tener una geometría editorial distinta (splits 7/5, 8/4, bloques a sangre, paneles arquitectónicos).
4. **Higiene CSS (`src/app/globals.css`):** Contiene ~450 líneas de clases heredadas sin uso junto a utilidades Tailwind. Debe depurarse y consolidarse sobre tokens semánticos claros.
5. **Iconografía y activos organizados (`src/assets/brand/**`, `src/assets/icons/**`):** Exportar SVGs limpios y sincronizar tokens con `docs/DESIGN_TOKENS.json`.
6. **Auditoría visual real en navegador:** Pendiente validar Desktop (`1440×900`), Tablet (`834×1194`), iPhone (`393×852`) y Android (`412×915`), contrastes WCAG 2.2 AA, CLS = 0 y flujos interactivos reales.

---

## 3. Fases y Compuertas (Gates)

- **Fase 1 (Completada):** Auditoría de repo, stack, herramientas y creación de `docs/PLAN.md`.
- **Fase 2:** Verificación de sesión en X + procesamiento en 3 lotes (`docs/research/x-batch-1.json`, `x-batch-2.json`, `x-batch-3.json`) + `docs/research/platform-patterns.md`.
- **Fase 3:** Curación radical (6–8 mecánicas) en `docs/DESIGN_CONTRACT.md`, tokens en `docs/DESIGN_TOKENS.json`, SVGs limpios en `src/assets/icons/**`, verificación de activos 3D/2D y motor `src/motion/**`.
- **Fase 4 (Gate Visual — Vertical Slice):** Refactor de tokens/CSS, shell (`Navbar`, `Footer`), `BrandIntro` no bloqueante y Home editorial con coreografía real + revisión visual en navegador antes de propagar.
- **Fase 5:** Alineación de páginas de ecosistema, divisiones, productos, research (DeepCore futura IA gratuita en desarrollo), legal, contacto, auth y perfil (`/login`, `/register`, `/account`).
- **Fase 6 (QA & Verificación Final):** `typecheck`, `lint`, `build`, pruebas en navegador multi-viewport, auditoría anti-plantilla + WCAG y emisión de `docs/QA_REPORT.md`.
