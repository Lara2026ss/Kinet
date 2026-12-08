# ALVRYX — Platform & Engineering Patterns Reference

**Ámbito:** Patrones técnicos verificados y aplicables directamente a la plataforma corporativa web ALVRYX (escritorio, tablet, iPhone y Android). Cero teoría genérica.

---

## 1. Apple Human Interface Guidelines (HIG) — Web & iOS Safari
- **Safe Areas obligatorias:** `viewport-fit=cover` + padding dinámico con `env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`, `env(safe-area-inset-left)` y `env(safe-area-inset-right)` en header fijo, drawers móviles y footer.
- **Objetivos táctiles:** Mínimo `44×44px` (`min-h-[44px] min-w-[44px]`) en todos los botones, enlaces de navegación móvil, cierres de diálogo y controles de avatar.
- **Tipografía y escala dinámica:** Evitar bloquear zoom (`user-scalable=no` prohibido). Usar `font-size >= 16px` en `<input>`/`<textarea>` en móvil para evitar auto-zoom no deseado en iOS Safari.
- **Viewport real móvil:** Usar `100svh` para el hero inicial (evita saltos cuando la barra de direcciones de iOS Safari se retrae) y `100dvh` para drawers/modales a pantalla completa.
- **Materiales ópticos:** `backdrop-filter` restringido exclusivamente a la barra de navegación fija y overlays modales, nunca en tarjetas dentro de scroll continuo. Respetar `@media (prefers-reduced-transparency: reduce)` con fondos sólidos legibles.

## 2. Material Design 3 — Adaptive Layouts & Android
- **Puntos de quiebre adaptativos:**
  - Compacto (móvil `< 600px` / `< 768px`): columna única, margen lateral `16px–24px`, drawer nativo `<dialog>`.
  - Mediano (tablet `768px–1024px`): splits asimétricos controlados (7/5 o 6/6) con espaciado generoso.
  - Expandido (escritorio `>= 1280px`): retícula editorial de 12 columnas con ancho máximo `1360px–1440px`.
- **Estados táctiles y foco:** Estados diferenciados de `hover` (solo `@media (hover: hover)` para evitar hover pegajoso en pantallas táctiles), `active` (`scale(0.98)` táctil inmediato) y `:focus-visible` con anillo de alto contraste (`2px solid #8FD8E8`, `outline-offset: 3px`).
- **Movimiento expresivo con disciplina:** Curvas desaceleradas para entradas (`cubic-bezier(0.22, 1, 0.36, 1)`), rápidas para interacciones frecuentes (`150ms–220ms`), y sin animación en comandos de alta frecuencia (`⌘K`).

## 3. CSS Moderno (Baseline)
- **Propiedades compositor-only:** Animar exclusivamente `transform`, `opacity` y `clip-path`. Prohibido animar `width`, `height`, `top`, `left` o `box-shadow` en scroll.
- **Diálogos nativos:** Usar `<dialog>` con `.showModal()` para el drawer móvil (gestión nativa de `Escape`, top-layer y backdrop sin z-index frágiles).
- **Tipografía editorial moderna:** `clamp()` fluido, `text-wrap: balance` en titulares `h1`/`h2`, `text-wrap: pretty` en párrafos, `font-variant-numeric: tabular-nums` en índices técnicos (`01`, `DIV—01`, coordenadas).
- **Espacio de color OKLCH + fallback Hex:** Definir tokens en `oklch()` con fallback hex para uniformidad perceptual entre superficies oscuras (`#0A0F14`, `#101820`) y papel editorial (`#EFECE6`).
- **Aislamiento de renderizado:** `overflow-x: clip` en contenedores raíz (preserva `position: sticky` a diferencia de `overflow: hidden`) y `content-visibility: auto` en secciones inferiores si aplica sin romper anchors.

## 4. Accesibilidad WCAG 2.2 AA
- **Contraste verificado:** Texto principal `>= 7:1` (`#F4F7F9` sobre `#0A0F14`), texto secundario `>= 4.5:1` (`#9BB0C1` / `#B8C7D4` sobre `#0A0F14`; `#2B3744` sobre `#EFECE6`).
- **Navegación por teclado:** Skip-to-content funcional, orden de tabulación lógico, `aria-expanded` / `aria-controls` en mega-menú y drawer, cierre con `Escape` y restauración de foco.
- **Preferencias de usuario:** Respeto estricto a `prefers-reduced-motion: reduce` (desactiva intros automáticas, reemplaza reveals con aparición directa, pausa `FlowField` en canvas) y `prefers-reduced-transparency: reduce`.

## 5. Core Web Vitals (LCP, INP, CLS)
- **LCP < 2.5s:** Imagen hero 3D con `<picture>` (WebP + PNG fallback), `width`/`height` explícitos y `fetchPriority="high"`. `BrandIntro` nunca debe bloquear indexación ni impedir interacción (omitible en 1 clic/`Escape` y desactivable).
- **CLS = 0:** Dimensiones intrínsecas en todas las imágenes y SVGs; fuentes Google cargadas con `next/font` y `display: 'swap'`; toggles/tabs/mega-menú sin desplazamiento de contenido adyacente (`position: absolute` para mega-menú).
- **INP < 200ms:** `FlowField` pausado automáticamente con `IntersectionObserver` cuando sale del viewport y mediante `document.hidden`; cero listeners de scroll bloqueantes en el hilo principal.
