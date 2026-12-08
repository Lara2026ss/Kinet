# ALVRYX — QA, Visual Critic & Performance Report

**Fecha:** 2026-12-06  
**Repositorio:** `Lara2026ss/Alvryx` (`C:\Users\mauri\.gemini\antigravity\scratch\nexora`, rama `codex/alvryx-from-scratch`)  
**Entorno verificado:** Build de producción Next.js `16.4.3` (Turbopack) servido en `http://localhost:3100`, auditado en Chromium (navegador de Antigravity).

---

## 1. Verificación Técnica Estática y Build

| Check | Comando | Resultado |
|---|---|---|
| TypeScript strict check | `npm run typecheck` (`tsc --noEmit`) | **PASS (exit 0)** |
| ESLint | `npm run lint` (`eslint .`) | **PASS (exit 0)** |
| Production Build | `npm run build` (`next build`) | **PASS (exit 0 · 42/42 rutas generadas)** |

> **Nota de seguridad observada:** Next.js `16.4.3` reportó un aviso de vulnerabilidad conocida en la versión instalada y recomendó ejecutar `next upgrade --agent=security`. Se informa al propietario del repositorio para decidir la actualización.

---

## 2. Auditoría Visual y Funcional en Navegador (Worker 5)

### Hallazgos Críticos Detectados y Corregidos en el Ciclo de QA
1. **[CORREGIDO · Alta] Oclusión del botón `"Omitir"` en `BrandIntro`:**
   - **Causa raíz:** `BrandIntro` se montaba dentro del `<section className="... isolate">` del Hero, quedando atrapado debajo del `<header>` fijo (`z-40`). Al hacer clic en `"Omitir"` se activaba `"Sign in"` del Navbar.
   - **Corrección (`src/components/brand/BrandIntro.tsx`):** Migrado a `createPortal(..., document.body)` con `z-[100]`.
   - **Re-verificación:** **PASS** — Al abrir `"Intro 3D"`, el diálogo cubre el Navbar (`1430×900`, todos los controles del Navbar ocluidos) y el clic directo en `"Omitir"` (`106.4×44px`) cierra el diálogo limpiamente manteniendo la ruta en `/`.
2. **[CORREGIDO · Alta] Titulares `<h2>` ocultos por `ClipReveal`:**
   - **Causa raíz:** `ClipReveal` inicializaba con `clipPath: 'inset(0% 0% 100% 0%)'` + `opacity: 0.01`, dejando los 7 `<h2>` del Home ocultos al no disparar intersección en scroll.
   - **Corrección (`src/motion/EditorialReveal.tsx`):** Inicialización desde estado visible (`clipPath: 'inset(0% 0% 16% 0%)'`, `y: 10`) con `viewport={{ once: true, amount: 'some' }}`.
   - **Re-verificación:** **PASS** — Los 7 `<h2>` (`A-01` a `A-07`) renderizan visibles (`visible: true`), con texto completo y cajas no nulas, sin huecos visuales.

---

## 3. Matriz de Verificación Multi-Viewport y Flujos

| Prueba / Viewport | Resultado | Evidencia observada |
|---|---|---|
| **Desktop (`1440×900`) — Home `/`** | **PASS** | `html`/`body` = `1430px` (`0px` overflow horizontal). Split 7/5 Hero, render 3D Blender cargado (`476.3×326.9px`), 7/7 `<h2>` visibles, Footer 4 columnas íntegro. |
| **Ecosystem Mega-Menu** | **PASS** | Abre con `aria-expanded="true"`, `CLS = 0` (`navBox` fijo en `1350×58`, `x=40, y=12`), cierra con `Escape`. |
| **Command Palette (`⌘K`)** | **PASS** | Abre (`672×666`, 31 elementos indexados) y cierra limpiamente con `Escape`. |
| **Alvryx DeepCore (`/research`)** | **PASS** | HTTP 200, muestra explícitamente `"Proyecto futuro · En desarrollo"` y `"DISPONIBILIDAD: AÚN NO LANZADA"` en ledger vertical con hairlines (`01`/`02`/`03`), sin grilla genérica de 3 tarjetas. |
| **Auth & Profile (`/login`, `/account`)** | **PASS** | Declaración honesta de autenticación en memoria (PBKDF2 + HTTP-Only cookie, sin Firebase Auth conectado aún) y gestor local de avatar (`SOLO VISTA PREVIA LOCAL`, validación MIME + firma binaria, recorte en `<canvas>`). |
| **Tablet (`834×1194`)** | **PASS** | `html`/`body`/`main`/`footer` = `824px`, `body.x = 0`, `0px` overflow horizontal. |
| **iPhone (`393×852`) + Mobile Drawer** | **PASS** | `383px` (`0px` overflow). Drawer móvil `<dialog>` abre/cierra limpio; 14/14 objetivos táctiles medidos `>= 44px` (`44×44` a `48×319`, `0` fallos). |
| **Android (`412×915`)** | **PASS** | `402px` en todas las secciones (`0px` overflow horizontal). |
| **Consola y Red** | **PASS** | `0` errores de consola, `0` respuestas `404`/`500` (solo el `401` esperado en `GET /api/auth/me` sin sesión). |

---

## 4. Auditoría Anti-Plantilla y Honestidad
- ✅ Logo oficial preservado intacto desde `public/brand/`.
- ✅ Cero heroes centrados genéricos, cero grillas repetitivas de 3 tarjetas simétricas en Home ni en `/research`, cero manchas violetas o blur decorativo sobre tarjetas.
- ✅ Cada sección del Home presenta composición distinta (7/5 Hero, 8/4 Manifiesto + franja de 4 principios hairline, 4/8 sticky Ecosistema, 5/7 planos Zalvryx Host, 5/7 invertido Co. Web, Double-Bezel DeepCore, 5/7 Feature + Ledger Products, 7/5 Díptico Innovation/Contact).
- ✅ Cero cifras, premios, clientes o fechas inventadas.
- ⚠️ **Notas menores pendientes de seguimiento opcional:** un `<img>` oculto con `src=""` en DOM del Home y numeración de badges en Command Palette que salta de `06` a `08` (no bloqueantes).
