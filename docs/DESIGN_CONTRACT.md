# ALVRYX — DESIGN CONTRACT (Curación Radical)

**Versión:** 4.1 (Anti-Plantilla · Ingeniería Editorial)  
**Estado:** Vinculante para todos los workers de frontend, motion, identidad y QA.

---

## 1. Curación Radical: 7 Mecánicas Seleccionadas (32 Descartadas)

De las 39 publicaciones inspeccionadas en `docs/research/x-batch-1..3.json`, **solo se adoptan 7 mecánicas coherentes entre sí**:

1. **Retícula Editorial con Hairlines e Indexación Monospace** (`#25 @BardhylBytyqi`, `#38 @0xCodila`)
   - Splits asimétricos (`7/5`, `8/4`, bloques a sangre), divisores hairline de `1px` (`rgba(255,255,255,0.12)` en grafito; `rgba(10,15,20,0.16)` en papel), alternancia grafito `#0A0F14` ↔ papel editorial `#EFECE6`, índices tabulares (`01`, `DIV—01`, `A—01`).
2. **Navegación Zero-Layout-Shift + Mega-Menú Estable** (`#12 @diegohaz`, `#10 @ozkanhancioglu`)
   - Disparadores anclados sin desplazamiento de layout (`CLS = 0`), transición `255ms` (`cubic-bezier(0.22, 1, 0.36, 1)`), vidrio translúcido restringido **únicamente** a la barra superior fija y overlays, drawer móvil nativo `<dialog>` con safe areas.
3. **Padding Óptico en Botones + Iconografía 24×24 Propia** (`#14 @MichaelFilipiuk`, `#13 @noman_huge`, `#9 @banhosdev`)
   - Compensación óptica en botones con icono: menor padding del lado del icono (`pl-6 pr-2.5` o `pl-3.5 pr-5`), gap compacto (`6–8px`). Iconos duotono propios en retícula `24×24` (área activa `18×18`, trazo `1.5px`, acento `#0070F3` / `#8FD8E8`) exportados en `src/assets/icons/`.
4. **Coreografía Editorial: `clip-path` Reveals y Scroll-Linked Progress** (`#1 @augustasdesign`, `#21 @amananimates`, `#35 @Abmankendrick`)
   - Prohibido repetir `opacity: 0 -> 1` + `translateY(20px)` en toda la página. Se usa:
     - Máscara `clip-path: inset(0 0 100% 0) -> inset(0 0 0% 0)` para titulares y bloques clave.
     - Trazado de hairlines (`scaleX: 0 -> 1`, `transform-origin: left`).
     - Rail de progreso superior acoplado al scroll (`useScroll` + `useSpring`, solo `scaleX`).
     - Respeto estricto a `prefers-reduced-motion: reduce`.
5. **Contenedores Double-Bezel + Escultura 3D Blender con Fallback 2D** (`#27 @rakshaa_t`, `#39 @0xCodder`)
   - Marco arquitectónico exterior (`p-2`, borde `1px`) envolviendo núcleo interior con radio concéntrico (`radius_inner = radius_outer - padding`). Render 3D oficial de Blender 5.3 (`alvryx-3d-hero.webp`, `alvryx-3d-emblem.webp`) con fallback 2D SVG/PNG ligero para móvil y `prefers-reduced-motion`.
6. **Carga Táctil de Avatar con Telemetría Monospace y Recorte Canvas** (`#6 @benchodev`, `#37 @seanaiux`, `#18 @disarto_max`)
   - Dropzone punteada, validación de firma binaria (`PNG/JPG/WebP <= 2MB`), telemetría monospace del archivo, barra segmentada de progreso, recorte cuadrado en `<canvas>` y declaración honesta de vista previa local.
7. **Disciplina de Espaciado Móvil y Ergonomía Táctil 44–48px** (`#22 @MichaelFilipiuk`, `#4 @Cartidise`, `#38 @0xCodila`)
   - Separación estricta entre densidad intra-grupo (`8–12px`) y respiro entre secciones (`64–128px`), objetivos táctiles `>= 44×44px`, `100svh` en hero y `100dvh` en drawer.

### Descartadas Explícitamente (32 referencias)
- **Degradados decorativos / blobs / glows genéricos** (`#2`, `#5`, `#7`, `#16`): rompen la disciplina de grafito arquitectónico.
- **Refracción WebGL2 sobre texto** (`#11`): degrada legibilidad WCAG y GPU móvil.
- **Tiendas, precios y pagos** (`#27` billetera cripto, `#30` hold-to-pay, `#32` tabla de precios): ALVRYX no vende suscripciones ni inventa planes comerciales.
- **Widgets flotantes invasivos y menús laterales ocultos** (`#20`, `#29`, `#8`): reducen descubribilidad en móvil; reemplazados por `⌘K` Command Palette y top bar clara.
- **Demos no-UI / timelapses de editor** (`#15`, `#26`): referencia de proceso, no mecánica web.
- **Grillas simétricas de 3 tarjetas o heroes centrados** (`#32`, `#34` layout): prohibidos por las leyes anti-plantilla.

---

## 2. Valores Numéricos Exactos del Sistema Visual

### Paleta Exacta (Hex + OKLCH)
| Token | Hex | OKLCH | Uso |
|---|---|---|---|
| `--alv-bg` | `#0A0F14` | `oklch(15% 0.018 239)` | Lienzo oscuro principal |
| `--alv-bg-deep` | `#070C12` | `oklch(13% 0.016 242)` | Bandas de máxima profundidad (Hero, DeepCore) |
| `--alv-surface` | `#101820` | `oklch(20% 0.022 236)` | Superficies elevadas y paneles técnicos |
| `--alv-paper` | `#EFECE6` | `oklch(94% 0.018 92)` | Banda editorial clara principal |
| `--alv-paper-warm` | `#E7E2D8` | `oklch(91% 0.020 88)` | Banda editorial cálida secundaria |
| `--alv-text` | `#F4F7F9` | `oklch(97% 0.006 230)` | Texto primario sobre oscuro (contraste > 17:1) |
| `--alv-muted` | `#9BB0C1` | `oklch(73% 0.030 235)` | Texto secundario sobre oscuro (contraste > 7.5:1) |
| `--alv-ink` | `#0A0F14` | `oklch(15% 0.018 239)` | Texto primario sobre papel editorial |
| `--alv-ink-muted` | `#2B3744` | `oklch(32% 0.024 240)` | Texto secundario sobre papel (> 9:1) |
| `--alv-blue` | `#0070F3` | `oklch(58% 0.21 254)` | **Azul Alvryx** (extraído del logo oficial) — acento quirúrgico |
| `--alv-blue-ink` | `#0055D4` | `oklch(48% 0.20 258)` | Azul Alvryx de alto contraste sobre papel claro (> 6.2:1) |
| `--alv-ice` | `#8FD8E8` | `oklch(83% 0.065 212)` | Índices técnicos, foco `:focus-visible`, indicadores activos |
| `--alv-line-dark` | `rgba(255,255,255,0.12)` | `oklch(100% 0 0 / 12%)` | Hairline `1px` en oscuro |
| `--alv-line-light` | `rgba(10,15,20,0.16)` | `oklch(15% 0.018 239 / 16%)` | Hairline `1px` en papel claro |

### Escala Tipográfica Exacta
- **Display (`Space Grotesk`, `--font-display`, pesos `500/600/700`):**
  - Hero H1: `clamp(2.85rem, 6.8vw, 5.75rem)`, `line-height: 0.94`, `letter-spacing: -0.05em`, `text-wrap: balance`.
  - Section H2: `clamp(2.15rem, 5vw, 4.35rem)`, `line-height: 0.96`, `letter-spacing: -0.048em`.
  - Division H3: `clamp(1.35rem, 2.2vw, 1.85rem)`, `line-height: 1.08`, `letter-spacing: -0.03em`.
- **Body (`Plus Jakarta Sans`, `--font-jakarta`, pesos `400/500/600`):**
  - Base: `15px–16px`, `line-height: 1.65`, `text-wrap: pretty`.
- **Technical / Metadata (`JetBrains Mono`, `--font-jetbrains`, pesos `400/500/600`):**
  - Indices / Labels: `10px–11px`, `uppercase`, `letter-spacing: 0.14em`, `font-variant-numeric: tabular-nums`.

### Espaciado, Radios y Curvas de Movimiento
- **Espaciado:** intra-grupo `8px / 12px / 16px`; inter-bloque `24px / 32px / 48px`; secciones `py-24 sm:py-32` (`96px–128px`).
- **Radios concéntricos:** Double-Bezel exterior `28px–32px` con `p-2` (`8px`) → interior `20px–24px`; controles táctiles `9999px` (pill) o `12px`.
- **Curvas calibradas (`src/motion/tokens.ts`):**
  - `EASE_EDITORIAL`: `[0.22, 1, 0.36, 1]` (`0.65s` reveals por `clip-path`).
  - `EASE_UI`: `[0.23, 1, 0.32, 1]` (`0.255s` menús/toggles).
  - `SPRING_TACTILE`: `{ type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }` (microestados).

---

## 3. Composición Única por Sección del Home (Cero Repetición)

| # | Sección | Fondo | Geometría Editorial Única |
|---|---|---|---|
| **01** | **Hero ALVRYX** | `#070C12` + FlowField | Split asimétrico **7/5**: izquierda titular `clip-path` + CTAs con padding óptico; derecha marco Double-Bezel con render 3D Blender + `ParallaxFrame` ligado al scroll. |
| **02** | **La Compañía** | `#EFECE6` (Papel) | Manifiesto editorial **8/4** alineado a la base (`items-end`) con regla hairline animada `scaleX` y 4 principios en franja inferior numerada. |
| **03** | **Ecosistema (6 Divisiones)** | `#0D151D` | **Índice Arquitectónico Interactivo** (split **4/8** sticky a la izquierda + matriz de 6 filas con hairline y detalle expandido al foco/hover). |
| **04** | **Zalvryx Host** | `#0A0F14` | **Split 5/7 con Diagrama de Capas Numeradas** (bloque técnico a sangre derecha con 3 planos de infraestructura y estado verificable). |
| **05** | **Alvryx Co. Web** | `#E7E2D8` (Papel cálido) | **Split invertido 5/7** con panel de especificaciones de ingeniería en oscuro a la izquierda (contraste tonal invertido) y narrativa editorial a la derecha. |
| **06** | **Alvryx DeepCore** | `#070C12` | **Contenedor Double-Bezel Monolítico** con emblema 3D Blender, badge explícito `Proyecto futuro · En desarrollo` y política de transparencia sin specs inventadas. |
| **07** | **Products & Solutions** | `#111A22` | **Editorial Feature Split (Asimétrico 6/6 + Registro Lateral)** — distinto a la lista de divisiones: producto insignia verificado (Cold-Gas Lab 3D con SHA-256) destacado en bloque arquitectónico a la izquierda y catálogo compacto indexado a la derecha. |
| **08** | **Innovation + Recursos/Contacto** | `#EFECE6` | **Díptico Editorial 7/5**: izquierda archivo de prototipos experimentales claramente separados; derecha bloque oscuro compacto de documentación y contacto directo. |
