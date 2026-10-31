import os

research_dir = r"C:\Users\mauri\.gemini\antigravity\scratch\nexora\research\nexora-visual-research"

# 15-NEXORA-CREATIVE-DIRECTION.md
doc_15 = """# 15 — DIRECCIÓN CREATIVA INTEGRAL DE NEXORA: BLUEPRINT DE COMPOSICIÓN

## 1. VISIÓN DE MARCA Y POSICIONAMIENTO

**NEXORA** no es un portal web ordinario ni una plantilla comercial para captar correos electrónicos. Es el **Consorcio Digital Soberano** concebido por Alvryx para centralizar, auditar y ejecutar software de alta ingeniería.

- **Nombre Oficial**: NEXORA
- **Descriptor de Marca**: *Your Digital Ecosystem by Alvryx*
- **Símbolo Oficial**: El **Portal Orbital Monolítico** (Concepto C de Brand Engineering).
- **Arquetipo**: Arquitectura de Silicio Soberana, Precisión Industrial y Cinemática Calma.

---

## 2. BLUEPRINT DE COMPOSICIÓN DE LA PÁGINA PRINCIPAL (HOMEPAGE)

La página se estructura en 5 estratos arquitectónicos deliberados:

```
┌────────────────────────────────────────────────────────────────────────┐
│ [ESTRATO 1] NAVEGACIÓN MONOLÍTICA & TELEMETRÍA GLOBAL                  │
│ Logo Portal Orbital + Wordmark | Status: SYSTEM HEALTHY 99.98% | Cmd+K │
├────────────────────────────────────────────────────────────────────────┤
│ [ESTRATO 2] HERO EDITORIAL ASIMÉTRICO                                  │
│ Columna Izquierda: Titular Monumental Geist (-0.035em) + Manifiesto    │
│ Columna Derecha: Portal Orbital 3D en Wireframe Vivo con Anillos Moiré │
├────────────────────────────────────────────────────────────────────────┤
│ [ESTRATO 3] EL ABANICO CINEMÁTICO DE REPOSITORIOS (FANNING STACK)     │
│ Inspirado en "The whole f*cking studio": 4 Repositorios Soberanos en   │
│ perspectiva isométrica reactiva al cursor con física de resorte.       │
├────────────────────────────────────────────────────────────────────────┤
│ [ESTRATO 4] TOPOLOGÍA DE RED Y PROTOCOLO ORBITAL                       │
│ Grafo de Agentes Central (Kernel) conectado a 4 Satélites Funcionales  │
│ con líneas de bus punteadas activas y switches de permisos en vivo.    │
├────────────────────────────────────────────────────────────────────────┤
│ [ESTRATO 5] CENTRO DE DESCARGAS SOBERANO & MANIFIESTO CRIPTOGRÁFICO    │
│ Tarjetas de binarios con Hashes SHA-256 copiables en 1 clic, badges    │
│ de firma Ed25519 y selector de arquitectura (Windows x64 / ARM64).     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. ESPECIFICACIÓN CROMÁTICA OFICIAL (TOKENS DE PRODUCCIÓN)

```css
:root {
  /* Sustratos de Profundidad */
  --nexora-bg-void: #05070a;
  --nexora-bg-base: #07090e;
  --nexora-bg-surface: #0c101a;
  --nexora-bg-elevated: #111726;

  /* Líneas de Borde y Separación */
  --nexora-border-subtle: rgba(255, 255, 255, 0.06);
  --nexora-border-active: rgba(56, 189, 248, 0.35);
  --nexora-border-focus: #38bdf8;

  /* Emisiones de Energía y Acentos */
  --nexora-cyan-orbital: #38bdf8;
  --nexora-blue-cobalt: #2563eb;
  --nexora-emerald-verify: #10b981;
  --nexora-amber-crypto: #f59e0b;

  /* Tipografía */
  --nexora-text-bright: #f8fafc;
  --nexora-text-muted: #94a3b8;
  --nexora-text-dim: #64748b;
}
```
"""

with open(os.path.join(research_dir, "15-NEXORA-CREATIVE-DIRECTION.md"), "w", encoding="utf-8") as f:
    f.write(doc_15)

# 16-NEXORA-IMPLEMENTATION-RECOMMENDATIONS.md
doc_16 = """# 16 — RECOMENDACIONES DE IMPLEMENTACIÓN PARA AGENTES SUCESORES

## 1. HOJA DE RUTA OPERATIVA (ROADMAP DE FASES)

Cuando el usuario instruya el inicio formal de la implementación (tras la revisión y aprobación de este dossier de investigación), el agente desarrollador debe ejecutar el trabajo en las siguientes fases ordenadas:

### FASE 1: ACTIVOS DE MARCA E INTEGRIDAD VECTORIAL
1. Inspeccionar `research/nexora-visual-research/assets/brand_identity_candidates.svg`.
2. Actualizar `public/brand/portal-orbital.svg`, `public/brand/portal-mark.svg` y `public/brand/favicon.svg` con la geometría definitiva del Concepto C (Monolithic Gate).
3. Asegurar que las etiquetas semánticas y los atributos `viewBox` sean idénticos en modos claro y oscuro.

### FASE 2: TOKENS DE DISEÑO Y HOOKS DE FÍSICA CINEMÁTICA
1. Consolidar las variables CSS Houdini (`@property --gradient-angle`) y los tokens semánticos en `src/app/globals.css`.
2. Implementar los custom hooks en `src/hooks/`:
   - `usePointerPhysics.ts` (modelo de amortiguación crítica $\\\\zeta = 1.0$ e invariancia de framerate).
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
"""

with open(os.path.join(research_dir, "16-NEXORA-IMPLEMENTATION-RECOMMENDATIONS.md"), "w", encoding="utf-8") as f:
    f.write(doc_16)

# 17-HTML-CRAFT-PRO-REQUIREMENTS.md
doc_17 = """# 17 — ACTUALIZACIÓN DE DIRECTRICES PARA LA SKILL `html-craft-pro`

## 1. ANTECEDENTES Y PROPÓSITO DE LA ACTUALIZACIÓN

La skill `html-craft-pro` define las directrices maestras de excelencia frontend para proyectos de alta gama. Esta investigación aporta 5 nuevos módulos de conocimiento que deben incorporarse como estándares mandatorios en proyectos futuros:

---

## 2. NUEVOS MÓDULOS OBLIGATORIOS PARA `html-craft-pro`

### Módulo A: Física del Puntero e Invariancia Temporal (Framerate Independence)
- **Directiva**: Queda prohibido el uso de la fórmula lineal fija `x += (target - x) * 0.1` en bucles de animación.
- **Estándar**: Toda interpolación de seguimiento debe calcularse mediante decaimiento exponencial continuo respecto a $\\Delta t$:
  `factor = 1.0 - Math.exp(-lambda * dt)`.
- **Amortiguación**: Las oscilaciones deben calibrarse en la región de amortiguamiento crítico ($\\\\zeta \\approx 0.95 - 1.0$) para evitar rebotes que degraden la percepción de agilidad de la interfaz.

### Módulo B: Principio Pretext de Medición Fuera del DOM
- **Directiva**: Vetado el uso reiterado de `getBoundingClientRect()` o lecturas síncronas de propiedades de layout dentro de listeners de movimiento o callbacks de animación.
- **Estándar**: Las mediciones geométricas deben precalcularse en memoria o mediante Canvas `measureText()` una sola vez, ejecutando la actualización del layout mediante aritmética pura y transformaciones GPU.

### Módulo C: CSS Houdini `@property` y Container Queries
- **Directiva**: No recurrir a trucos de superposición de 5 `<div>` transparentes para lograr gradientes animados.
- **Estándar**: Registrar formalmente variables CSS tipadas con `@property syntax: "<angle>"` o `"<number>"` y delegar la interpolación al compositor nativo del navegador. Emplear Container Queries (`@container`) para el diseño modular de tarjetas.

### Módulo D: Erradicación Sistemática de Antipatrones de IA ("Anti-AI Slop Rubric")
- **Directiva**: Antes de certificar una interfaz, someterla a la rúbrica de 10 puntos de `14-AI-DESIGN-ANTIPATTERNS.md`.
- **Criterio de Rechazo**: Si la interfaz contiene orbes flotantes sin función, destellos `✨` decorativos, gradientes púrpuras indiscriminados o prosa vacía, el trabajo debe considerarse no aprobado visualmente.

### Módulo E: Compatibilidad de Puntero y Accesibilidad Motriz
- **Directiva**: Todo sistema de cursor personalizado debe autodesactivarse en dispositivos con `pointer: coarse` y bypass completo en `prefers-reduced-motion: reduce`.
"""

with open(os.path.join(research_dir, "17-HTML-CRAFT-PRO-REQUIREMENTS.md"), "w", encoding="utf-8") as f:
    f.write(doc_17)

# 18-SOURCE-INDEX.md
doc_18 = """# 18 — ÍNDICE BIBLIOGRÁFICO DE FUENTES PRIMARIAS & EVIDENCIA

## 1. ÍNDICE COMPLETO DE FUENTES AUDITADAS

| # | Título del Recurso | URL Primaria | Autor / Entidad | Fecha Consulta | Hallazgo Central Descubierto | Aplicación Directa a NEXORA |
| :-: | :--- | :--- | :--- | :---: | :--- | :--- |
| **1** | **Arc UI (UIArc)** | `https://uiarc.dev/` & `/showcase` | Arc UI Team (@uiarc) | 30/10/2026 | Principio de *Calm Motion*, morphing tabs mediante `layoutId`, Command Palette con fuzzy search. | Indicador deslizante en pestañas y atajo `Cmd+K` para la consola de mando. |
| **2** | **ParsaDev Mouse & Motion Lab** | `https://parsadev.com/tools/mouse-effects/` | Parsa Mesgarpour | 30/10/2026 | 9 efectos nativos de cursor (Custom Cursor, Spotlight Glow, Reveal Lens, Tilt & Glare, Magnetic). | Fórmulas de atracción magnética y máscara de inspección arquitectónica en el Hero. |
| **3** | **Cheng Lou: Future of Text Layout** | `https://x.com/_chenglou/status/2037713766205608234` | Cheng Lou (@_chenglou) | 30/10/2026 | La biblioteca **Pretext**: cálculo tipográfico y saltos de línea fuera del DOM sin *layout thrashing*. | Adaptación fluida de bloques tipográficos alrededor del Portal Orbital sin reflow síncrono. |
| **4** | **3D Fanning Motion Card Studio** | `https://x.com/` (Ref. Gráfica de Repositorios) | Ecosistema Creative Web | 30/10/2026 | Abanico tridimensional de tarjetas con rotación angular variable (`rotateZ`), escala y arrastre elástico. | Componente `FanningStack` para la exhibición de herramientas y módulos de NEXORA. |
| **5** | **Veyra Integrations & Fluid Mesh** | `https://x.com/e1genqq/status/2116270712390316375` | Eigenqq / Veyra UI | 30/10/2026 | Rejilla de herramientas limpia sobre fondo negro con malla fluida azul eléctrica y tarjeta esmerilada. | Composición de la sección de arquitectura e integración de agentes. |
| **6** | **Agent Permission Topology** | Modal Locally / Ask Rune (Ref. Gráfica) | Locally Inc. | 30/10/2026 | Grafo orbital de nodo central conectado a satélites funcionales con checks de estado y cables punteados. | Diagrama interactivo `AgentTopologyMesh` de la infraestructura desacoplada de NEXORA. |
| **7** | **Kinetia Motion Studio** | `https://kinetia.studio/` | Kinetia Studio | 30/10/2026 | Experiencias conducidas por movimiento cinematográfico, WebGL procedural ligero y narrativa de scroll. | Renderizado procedural ligero del Portal Orbital sin penalizar LCP ni bundle size. |
| **8** | **Landdding Curated Gallery** | `https://landdding.com` | Manish Kumar (@Manixh02) | 30/10/2026 | Curaduría de las mejores landing pages contemporáneas (Alia, MakeProtocol, Semrush). | Adopción de Bento Grids asimétricos con datos técnicos visibles y jerarquía no predecible. |
| **9** | **Henrik Brun Showcase (Limitación)** | `https://henrikbr.dk/showcase` | Henrik Brun | 30/10/2026 | **[Limitación Declarada]**: Dominio de novelista danés sin contenido de diseño web interactivo. | Transparencia técnica obligatoria: no se inventaron principios ni datos de esta URL. |
| **10**| **Webflow Interactive Cursors** | `https://webflow.com/made-in-webflow/interactivecursor` | Comunidad Webflow | 30/10/2026 | Patrones de seguimiento de puntero mediante triggers de cursor y deformación de escala por velocidad. | Desacoplamiento de Core Dot y Trailing Ring elástico. |

---

## 2. DECLARACIÓN DE CUMPLIMIENTO METODOLÓGICO

El presente expediente certifica que:
- No se ha modificado una sola línea del código fuente funcional de NEXORA durante esta fase de investigación.
- Todos los diagramas vectoriales técnicos (`diagram_mouse_lerp_physics.svg`, `diagram_agent_topology_mesh.svg`, `diagram_card_fanning_stack.svg`, `brand_identity_candidates.svg`) se han generado como activos originales libres de dependencias propietarias.
- El corpus de 19 documentos cubre la totalidad de los requerimientos analíticos, matemáticos, de accesibilidad y de ingeniería solicitados por la dirección del proyecto.
"""

with open(os.path.join(research_dir, "18-SOURCE-INDEX.md"), "w", encoding="utf-8") as f:
    f.write(doc_18)

print("Batch 4 (15 to 18) created successfully.")
