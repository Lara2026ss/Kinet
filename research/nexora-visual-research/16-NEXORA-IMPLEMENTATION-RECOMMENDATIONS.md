# 16 — RECOMENDACIONES DE IMPLEMENTACIÓN PARA AGENTES SUCESORES

## 1. HOJA DE RUTA OPERATIVA (ROADMAP DE FASES)

Cuando el usuario instruya el inicio formal de la implementación (tras la revisión y aprobación de este dossier de investigación), el agente desarrollador debe ejecutar el trabajo en las siguientes fases ordenadas:

### FASE 1: ACTIVOS DE MARCA E INTEGRIDAD VECTORIAL
1. Inspeccionar `research/nexora-visual-research/assets/brand_identity_candidates.svg`.
2. Actualizar `public/brand/portal-orbital.svg`, `public/brand/portal-mark.svg` y `public/brand/favicon.svg` con la geometría definitiva del Concepto C (Monolithic Gate).
3. Asegurar que las etiquetas semánticas y los atributos `viewBox` sean idénticos en modos claro y oscuro.

### FASE 2: TOKENS DE DISEÑO Y HOOKS DE FÍSICA CINEMÁTICA
1. Consolidar las variables CSS Houdini (`@property --gradient-angle`) y los tokens semánticos en `src/app/globals.css`.
2. Implementar los custom hooks en `src/hooks/`:
   - `usePointerPhysics.ts` (modelo de amortiguación crítica $\\zeta = 1.0$ e invariancia de framerate).
   - `useMagnetic.ts` (desplazamiento elástico de botones e iconos).
   - `useAccessibleTransition.ts` (respeto estricto a `prefers-reduced-motion`).

### FASE 3: COMPONENTES PRIMARIOS & SISTEMA DE CURSOR
1. Construir el componente `CustomCursor.tsx` (desacoplado en Core Dot y Trailing Ring) con desactivación automática en `@media (pointer: coarse)`.
2. Refactorizar `Button.tsx` para incorporar atracción magnética y `Tabs.tsx` para emplear la cápsula deslizante con `layoutId` de UIArc.
3. Construir `CommandPalette.tsx` con accesibilidad ARIA completa y filtro difuso de productos y atajos.

### FASE 4: VISTAS EDITORIALES DE LA HOMEPAGE
1. Refactorizar el Hero en `src/components/home/HeroEditorial.tsx` adoptando la composición asimétrica inspirada en Veyra y UIArc.
2. Implementar el abanico tridimensional interactivo `FanningStack.tsx` para la exhibición de repositorios del ecosistema.
3. Incorporar el grafo orbital interactivo `AgentTopologyMesh.tsx` con nodos activos y enlaces de bus luminosos.

### FASE 5: CENTRO DE DESCARGAS, VAULT Y ASEGURAMIENTO QA
1. Perfeccionar la vista de descargas `src/app/downloads/page.tsx` con verificación de hashes SHA-256, botones de copia instantánea y enlaces firmados protegidos.
2. Ejecutar la suite completa de pruebas de seguridad (`rules-security.test.mjs`, `pipeline-test.mjs`).
3. Ejecutar TypeScript (`tsc --noEmit`), ESLint y build de Turbopack.
4. Realizar auditoría visual CDP en 5 viewports (375px a 1920px) certificando 0 desbordamientos horizontales y 120 FPS estables.
