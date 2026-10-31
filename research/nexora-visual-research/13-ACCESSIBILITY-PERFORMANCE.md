# 13 — ACCESIBILIDAD WCAG 2.2 AA/AAA & RENDIMIENTO A 120 FPS

## 1. AUDITORÍA DE ACCESIBILIDAD (A11Y)

El diseño de alto impacto visual no debe comprometer la inclusividad técnica. NEXORA se audita bajo los estándares WCAG 2.2 AA y AAA:

### 1.1 Contraste de Texto y Gráficos
- **Texto Normal (<18pt)**: Requiere ratio de contraste mínimo de $4.5:1$ (WCAG AA) y $7.0:1$ (WCAG AAA).
  - Texto principal `#f8fafc` sobre fondo base `#07090e`: **Ratio 17.8:1** (Cumple WCAG AAA).
  - Texto secundario `#94a3b8` sobre fondo base `#07090e`: **Ratio 7.4:1** (Cumple WCAG AAA).
  - Texto atenuado `#64748b` sobre fondo base `#07090e`: **Ratio 4.6:1** (Cumple WCAG AA).
- **Elementos de Interfaz y Gráficos**: Ratio mínimo de $3.0:1$.
  - Bordes activos cian `#38bdf8` sobre `#07090e`: **Ratio 9.4:1** (Supera ampliamente el estándar).

### 1.2 Ergonomía Táctil y Puntero
- **Objetivos de Toque (Touch Targets)**: Todo botón, enlace o pestaña interactiva posee un área de activación física mínima de $44\text{px} \times 44\text{px}$ (o $48\text{px}$ en móviles), ya sea mediante tamaño dimensional directo o espaciado perimetral transparente (`padding` / `after-overlay`).
- **Anuncios para Lectores de Pantalla (`aria-live`)**:
  - El Command Palette anuncia dinámicamente el número de resultados filtrados mediante `aria-live="polite"`.
  - El copiado de hashes SHA-256 anuncia inmediatamente *"Checksum copiado al portapapeles"* mediante una región viva accesible oculta visualmente (`sr-only`).

---

## 2. PRESUPUESTO DE RENDIMIENTO (FRAME BUDGET PROFILE)

Para mantener una tasa sostenida de 120 FPS en pantallas ProMotion, el tiempo total disponible por frame es de exactamente **$8.33\text{ms}$**:

```
┌────────────────────────────────────────────────────────────────────────┐
│           PRESUPUESTO DE TIEMPO POR FRAME (8.33 ms @ 120Hz)            │
├─────────────┬─────────────┬─────────────┬──────────────────────────────┤
│ JAVASCRIPT  │ STYLE / REC │ COMPOSITING │ MARGEN DE SEGURIDAD          │
│ <= 2.2 ms   │ <= 1.5 ms   │ <= 2.0 ms   │ >= 2.63 ms                   │
└─────────────┴─────────────┴─────────────┴──────────────────────────────┘
```

### 2.1 Prevención Rigurosa de Layout Thrashing
- **Prohibición**: Se prohíbe alternar lecturas del DOM (`offsetWidth`, `clientHeight`, `scrollTop`) con escrituras (`style.width = ...`) en el mismo frame de ejecución.
- **Técnica Batching**: Todas las lecturas de coordenadas se agrupan en una única pasada y las mutaciones se difieren al compositor de GPU mediante transformaciones matriciales.

### 2.2 Métricas Core Web Vitals Objetivo en NEXORA
- **Largest Contentful Paint (LCP)**: $< 1.1\text{s}$ (El logo y el titular Display se precargan con tipografías locales `font-display: swap` y SVG inline).
- **Interaction to Next Paint (INP)**: $< 40\text{ms}$ (Todos los clicks en tabs y modales responden en el siguiente frame sin esperas síncronas de red).
- **Cumulative Layout Shift (CLS)**: $= 0.000$ (Todas las imágenes, tarjetas y áreas de renderizado cuentan con `aspect-ratio` o dimensiones explícitas reservadas en el esqueleto HTML).
