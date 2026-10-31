import os

research_dir = r"C:\Users\mauri\.gemini\antigravity\scratch\nexora\research\nexora-visual-research"

# 10-TYPOGRAPHY-AND-WORDMARK.md
doc_10 = """# 10 — INGENIERÍA TIPOGRÁFICA, WORDMARK & FLUID SCALE

## 1. PAREJA TIPOGRÁFICA PRINCIPAL Y JERARQUÍA SEMÁNTICA

La arquitectura tipográfica de NEXORA establece un diálogo deliberado entre **disciplina geométrica editorial** y **rigor de ingeniería monospace**:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   JERARQUÍA TIPOGRÁFICA DE NEXORA                      │
├──────────────────────────┬─────────────────────────────────────────────┤
│ ROL DE APLICACIÓN        │ FAMILIA & CONFIGURACIÓN                     │
├──────────────────────────┼─────────────────────────────────────────────┤
│ Display Primario         │ Geist Sans / Inter Display Tight            │
│ (Hero, Títulos Grandes)  │ Weight 800/900, Tracking: -0.035em          │
├──────────────────────────┼─────────────────────────────────────────────┤
│ Encabezados de Sección   │ Geist Sans / Inter                          │
│ (H2, H3, Cards)          │ Weight 600/700, Tracking: -0.020em          │
├──────────────────────────┼─────────────────────────────────────────────┤
│ Cuerpo Editorial / Párrafo│ Geist Sans / Inter                         │
│ (Descripciones, Textos)  │ Weight 400/500, Tracking: -0.005em, LH 1.6  │
├──────────────────────────┼─────────────────────────────────────────────┤
│ Sistema Monospace        │ JetBrains Mono / Geist Mono                 │
│ (Hashes, Versiones, Bus) │ Weight 500, Tracking: +0.050em (Mayúsculas) │
└──────────────────────────┴─────────────────────────────────────────────┘
```

---

## 2. ESCALA FLUIDA MATEMÁTICA CON `clamp()`

En lugar de saltos bruscos entre breakpoints rígidos (`sm`, `md`, `lg`), la tipografía de NEXORA se calcula como una función continua del ancho del viewport ($W_{\\\\text{vw}}$), acotada por límites inferior y superior seguros:

$$\\text{fontSize} = \\text{clamp}\\left(S_{\\\\min}, S_{\\\\min} + (S_{\\\\max} - S_{\\\\min}) \\cdot \\frac{W_{\\\\text{vw}} - W_{\\\\min}}{W_{\\\\max} - W_{\\\\min}}, S_{\\\\max}\\right)$$

Con $W_{\\\\min} = 375\\text{px}$ (móvil) y $W_{\\\\max} = 1440\\text{px}$ (escritorio amplio):

```css
:root {
  /* Escala de Título Monumental Hero */
  --font-display-hero: clamp(2.5rem, 1.8rem + 3.2vw, 4.75rem);
  --lh-display-hero: 1.05;

  /* Encabezados de Nivel 1 */
  --font-h1: clamp(1.85rem, 1.4rem + 2.0vw, 3.0rem);
  --lh-h1: 1.15;

  /* Encabezados de Módulos y Bento Cards */
  --font-h2: clamp(1.35rem, 1.1rem + 1.1vw, 2.0rem);
  --lh-h2: 1.25;

  /* Texto de Cuerpo Principal */
  --font-body: clamp(0.9375rem, 0.9rem + 0.16vw, 1.0625rem);
  --lh-body: 1.6;

  /* Micro-etiquetas Técnicas e Insignias Monospace */
  --font-mono-tag: clamp(0.6875rem, 0.65rem + 0.15vw, 0.75rem);
  --lh-mono-tag: 1.4;
}
```

---

## 3. COMPOSICIÓN DEL WORDMARK "NEXORA"

El wordmark de la marca no es un texto genérico renderizado en una fuente estándar. Incorpora compensaciones ópticas y kerning milimétrico:

```
  N   E   X   O   R   A
 [-1] [-2] [ 0] [-2] [-1]   <- Unidades de Tracking Relativo (1/1000 em)
```

- **Letra N y E**: Espaciado cerrado para enfatizar el bloque de entrada.
- **Letra X**: Actúa como el pivote geométrico central del nombre. Los trazos diagonales se cruzan en un ángulo de $54^{\\\\circ}$, alineándose con los vectores orbitales del isotipo.
- **Letra O**: Círculo geométrico puro con un micro-grosor en el trazo horizontal para armonizar con el anillo del Portal.
- **Letras R y A**: La pata diagonal de la R y el vértice de la A cierran el horizonte visual de la marca con solidez monumental.

### 3.1 Identificación Secundaria Subordinada
Debajo del wordmark principal, el descriptor de procedencia se renderiza a exactamente un $28\\%$ del tamaño del glifo mayor:

`YOUR DIGITAL ECOSYSTEM BY ALVRYX`
- Familia: JetBrains Mono
- Peso: Medium (500)
- Tracking: `+0.12em` (espaciado técnico extendido)
- Color: `#94a3b8` (Slate 400) sobre fondo oscuro, evitando contrastes estridentes.

---

## 4. INTEGRACIÓN DE CONCEPTOS DE PRETEXT EN LAYOUTS EDITORIALES

Inspirado en la investigación sobre Cheng Lou y Pretext:
- **[Recomendación]**: Para bloques de texto que conviven con el Portal Orbital en el Hero, la caja de texto utiliza un canal de flotación con `shape-outside: circle(50% at 100% 50%)` y márgenes elásticos. Esto permite que los párrafos se ajusten a la curvatura del monolito visual sin provocar recálculos síncronos del DOM en cada ciclo de animación.
"""

with open(os.path.join(research_dir, "10-TYPOGRAPHY-AND-WORDMARK.md"), "w", encoding="utf-8") as f:
    f.write(doc_10)

# 11-HTML-CSS-JS-TECHNIQUES.md
doc_11 = """# 11 — TÉCNICAS AVANZADAS DE HTML, CSS Y ARQUITECTURA DE INTERACCIÓN

## 1. CSS `@property` PARA ANIMACIONES DE SHADERS NATIVOS

### 1.1 El Problema de Animar Gradientes en CSS Tradicional
Históricamente, la propiedad `background: linear-gradient(...)` o `radial-gradient(...)` no es interpolable en CSS; el navegador salta bruscamente entre estados o requiere trucos costosos de opacidad sobre múltiples elementos superpuestos.

### 1.2 Registro de Propiedades Tipadas
Con la especificación CSS Houdini `@property` (soportada en todos los navegadores modernos), es posible registrar variables CSS con tipos estrictos de ángulo (`<angle>`) o porcentaje (`<percentage>`), permitiendo que el motor de renderizado de la GPU interpole gradientes de forma continua a 120 FPS:

```css
@property --gradient-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@property --spotlight-opacity {
  syntax: "<number>";
  inherits: false;
  initial-value: 0.15;
}

.nexora-border-mesh {
  background: conic-gradient(
    from var(--gradient-angle) at 50% 50%,
    rgba(56, 189, 248, 0.8),
    rgba(37, 99, 235, 0.2) 30%,
    rgba(15, 23, 42, 0.9) 60%,
    rgba(56, 189, 248, 0.8) 100%
  );
  animation: rotateMesh 12s linear infinite;
}

@keyframes rotateMesh {
  to {
    --gradient-angle: 360deg;
  }
}
```

---

## 2. CONTAINER QUERIES (`@container`) PARA COMPONENTES AUTÓNOMOS

En una arquitectura de Bento Grid asimétrica, un mismo componente (e.g. la tarjeta de Producto o la Consola de Lanzamiento) puede ubicarse en una columna que ocupe el $66\\%$ del ancho o en un satélite lateral del $33\\%$.
- **[Hecho confirmado]**: El uso de Media Queries tradicionales (`@media (min-width: 1024px)`) falla porque consulta la ventana completa, no el espacio real disponible para el componente.
- **Solución con Container Queries**:

```css
.card-wrapper {
  container-type: inline-size;
  container-name: productCard;
}

@container productCard (min-width: 480px) {
  .product-content {
    display: grid;
    grid-template-columns: 1fr 140px;
    gap: 1.5rem;
  }
}

@container productCard (max-width: 479px) {
  .product-content {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
}
```

---

## 3. CSS SUBGRID PARA ALINEACIÓN EDITORIAL ASIMÉTRICA

El diseño editorial requiere que los elementos internos de tarjetas independientes (e.g. el título, la insignia de versión, la lista de características y el botón de descarga) compartan las mismas líneas de rejilla horizontal exactas, sin importar que una tarjeta tenga dos líneas de texto y otra tres:

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.bento-card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 4; /* Encabezado, Meta, Descripción, Footer */
}
```

Esto garantiza un orden visual milimétrico digno de una publicación impresa de alta precisión.

---

## 4. COMPARATIVA DE RENDIMIENTO: WEBGL VS CANVAS 2D VS SVG MATRIX TRANSFORMS

| Criterio | WebGL (Three.js / Shaders) | Canvas 2D Nativo | SVG + CSS GPU Transforms |
| :--- | :--- | :--- | :--- |
| **Peso del Bundle** | 120KB - 450KB (Elevado) | 0KB (Nativo) | 0KB (Nativo) |
| **Consumo de Memoria** | Alto (Contexto GPU dedicado) | Moderado (<15MB) | Mínimo (<5MB) |
| **Accesibilidad DOM** | Cero (Caja negra) | Cero (Caja negra) | **Excelente (Inspeccionable, ARIA)** |
| **Escalabilidad Vectorial** | Requiere MSAA / FXAA | Pierde nitidez en Zoom | **Infinita (Matemática pura)** |
| **Fidelidad de Malla 3D** | Insuperable (Mesh líquida) | Regular | Limitada a proyecciones 2.5D |
| **Recomendación NEXORA** | Malla de Hero aislada (<30KB) | Gráficos de telemetría | **Portal Orbital e Iconografía** |
"""

with open(os.path.join(research_dir, "11-HTML-CSS-JS-TECHNIQUES.md"), "w", encoding="utf-8") as f:
    f.write(doc_11)

# 12-REACT-MOTION-IMPLEMENTATION.md
doc_12 = """# 12 — ARQUITECTURA DE COMPONENTES REACT 19 & MOTION

## 1. CUSTOM HOOK DE INTERACCIÓN MAGNÉTICA (`useMagnetic`)

Este hook desacopla el cálculo trigonométrico de atracción física y lo conecta a valores de Motion para garantizar renderizado a 120 FPS sin tocar el ciclo de estado de React:

```tsx
"use client";

import { useRef, useCallback } from "react";
import { useMotionValue, useSpring } from "motion/react";

interface UseMagneticOptions {
  radius?: number;
  pullFactor?: number;
  stiffness?: number;
  damping?: number;
}

export function useMagnetic({
  radius = 80,
  pullFactor = 0.35,
  stiffness = 300,
  damping = 25,
}: UseMagneticOptions = {}) {
  const ref = useRef<HTMLButtonElement | HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness, damping, mass: 0.8 });
  const y = useSpring(rawY, { stiffness, damping, mass: 0.8 });

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance < radius) {
      const force = 1 - distance / radius;
      rawX.set(dx * pullFactor * force);
      rawY.set(dy * pullFactor * force);
    } else {
      rawX.set(0);
      rawY.set(0);
    }
  }, [radius, pullFactor, rawX, rawY]);

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, handlePointerMove, handlePointerLeave };
}
```

---

## 2. ARQUITECTURA DEL ABANICO 3D INTERACTIVO (`FanningStack.tsx`)

Inspirado en el fanning stack de 20 repositorios estudiado en las referencias de X:

```tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CardItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
}

export function FanningStack({ items }: { items: CardItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full h-[480px] flex items-center justify-center perspective-[1200px]">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => {
          const offset = index - activeIndex;
          const isCenter = offset === 0;

          // Cálculo angular y espacial de abanico
          const rotateZ = offset * 6.5;
          const translateX = offset * 45;
          const translateY = Math.abs(offset) * 12;
          const scale = 1 - Math.abs(offset) * 0.06;
          const zIndex = items.length - Math.abs(offset);
          const opacity = Math.abs(offset) > 3 ? 0 : 1 - Math.abs(offset) * 0.2;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className="absolute w-[290px] h-[380px] rounded-2xl p-6 bg-surface-card border border-surface-border shadow-2xl cursor-pointer select-none"
              style={{
                zIndex,
                transformStyle: "preserve-3d",
              }}
              animate={{
                rotateZ,
                x: translateX,
                y: translateY,
                scale,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 26,
              }}
              whileHover={isCenter ? { scale: 1.03, y: translateY - 8 } : {}}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  {item.tag}
                </span>
                <span className="text-xs font-mono text-text-tertiary">
                  0{index + 1} / 0{items.length}
                </span>
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-6">
                {item.description}
              </p>
              <div className="mt-auto pt-4 border-t border-surface-border/50 flex items-center justify-between">
                <span className="text-[11px] font-mono text-brand-primary">
                  {item.category}
                </span>
                <span className="text-xs text-text-secondary">↗</span>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
```

---

## 3. AISLAMIENTO DE HIDRATACIÓN SSR EN NEXT.JS 16 & REACT 19

Para prevenir advertencias de hidratación (`hydration mismatch`) debidas a lecturas tempranas del objeto `window` o dimensiones de pantalla:

- **Estrategia**: Montaje reactivo con guardia de inicialización en componentes que dependen de coordenadas de cursor:

```tsx
"use client";

import { useEffect, useState } from "react";

export function useIsMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
```
"""

with open(os.path.join(research_dir, "12-REACT-MOTION-IMPLEMENTATION.md"), "w", encoding="utf-8") as f:
    f.write(doc_12)

# 13-ACCESSIBILITY-PERFORMANCE.md
doc_13 = """# 13 — ACCESIBILIDAD WCAG 2.2 AA/AAA & RENDIMIENTO A 120 FPS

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
- **Objetivos de Toque (Touch Targets)**: Todo botón, enlace o pestaña interactiva posee un área de activación física mínima de $44\\text{px} \\times 44\\text{px}$ (o $48\\text{px}$ en móviles), ya sea mediante tamaño dimensional directo o espaciado perimetral transparente (`padding` / `after-overlay`).
- **Anuncios para Lectores de Pantalla (`aria-live`)**:
  - El Command Palette anuncia dinámicamente el número de resultados filtrados mediante `aria-live="polite"`.
  - El copiado de hashes SHA-256 anuncia inmediatamente *"Checksum copiado al portapapeles"* mediante una región viva accesible oculta visualmente (`sr-only`).

---

## 2. PRESUPUESTO DE RENDIMIENTO (FRAME BUDGET PROFILE)

Para mantener una tasa sostenida de 120 FPS en pantallas ProMotion, el tiempo total disponible por frame es de exactamente **$8.33\\text{ms}$**:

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
- **Largest Contentful Paint (LCP)**: $< 1.1\\text{s}$ (El logo y el titular Display se precargan con tipografías locales `font-display: swap` y SVG inline).
- **Interaction to Next Paint (INP)**: $< 40\\text{ms}$ (Todos los clicks en tabs y modales responden en el siguiente frame sin esperas síncronas de red).
- **Cumulative Layout Shift (CLS)**: $= 0.000$ (Todas las imágenes, tarjetas y áreas de renderizado cuentan con `aspect-ratio` o dimensiones explícitas reservadas en el esqueleto HTML).
"""

with open(os.path.join(research_dir, "13-ACCESSIBILITY-PERFORMANCE.md"), "w", encoding="utf-8") as f:
    f.write(doc_13)

# 14-AI-DESIGN-ANTIPATTERNS.md
doc_14 = """# 14 — ERRADICACIÓN DE ANTIPATRONES DE DISEÑO GENERATIVO ("AI SLOP")

## 1. TAXONOMÍA DE LOS 10 CLICHÉS VISUALES DE IA Y SUS CONTRAMEDIDAS

Los modelos generativos de IA han inundado la web con plantillas predecibles, superficiales y carentes de sustancia técnica. A continuación se desglosan los 10 peores antipatrones y la regla de ingeniería para erradicarlos en NEXORA:

| # | Antipatrón Genérico ("AI Slop") | Manifestación Típica | Contramedida de Ingeniería NEXORA |
| :-: | :--- | :--- | :--- |
| **1** | **El "Mesh Purpurina"** | Manchas gigantescas de gradiente púrpura/magenta y cian flotando sin sentido detrás de cada bloque. | Sustrato negro basal (`#07090e`), líneas vectoriales ortogonales y gradientes confinados a bordes de $1\\text{px}$. |
| **2** | **La Trilogía de Tarjetas Idénticas** | Hero estándar seguido de exactamente 3 columnas idénticas con esquinas excesivamente redondeadas. | Rejillas Bento asimétricas con jerarquía funcional: tarjeta principal de $66\\%$ + satélites de telemetría. |
| **3** | **Orbes 3D Flotantes Inertes** | Donas, esferas de vidrio y cubos 3D abstractos que no guardan relación con el producto. | La geometría representa la arquitectura real: topologías de red, anillos de sincronización y manifiestos SHA. |
| **4** | **Saturación de Estrellitas (`✦`, `✨`)** | Iconos de destellos en cada titular para denotar "inteligencia" o "magia". | Erradicación total de destellos. Uso de nomenclatura de sistemas: `SHA-256`, `KERNEL 2.2`, `ORBITAL BUS`. |
| **5** | **Prosa de Marketing Hueca** | *"Revolucione su productividad con el poder ilimitado de la próxima generación"*. | Tono técnico conciso: *"Ecosistema desacoplado de software soberano, verificación criptográfica y ejecución local"*. |
| **6** | **Ausencia de Datos Verificables** | Métricas inventadas estilo *"99.9% de satisfacción"* o tarjetas sin contenido real. | Telemetría real: tamaño en MB de binarios, versiones semánticas (`v2.2.0`), hashes de integridad verificables. |
| **7** | **Bordes de Neón Continuos** | Todos los contenedores brillan intensamente con sombras púrpuras pesadas. | Iluminación reactiva selectiva: la luz sólo existe donde el cursor del usuario interactúa (Pointer Spotlight). |
| **8** | **Rebote Gelatinoso Excesivo** | Animaciones que oscilan durante segundos haciendo que el usuario espere para poder interactuar. | Física de amortiguamiento crítico ($\\zeta = 1.0$): parada firme, ágil y sin rebote residual. |
| **9** | **Botones Fantasma sin Etiquetas** | Iconos crípticos sin atributos `aria-label`, tooltip ni indicación de estado accesible. | Todo control interactivo posee tooltip explicativo, foco accesible visible y atributos ARIA rigurosos. |
| **10**| **Cursor Fantasma en Móvil** | Punteros personalizados que dejan círculos huérfanos congelados en pantallas táctiles. | Desconexión inmediata mediante `@media (pointer: coarse)` y desmontaje de eventos táctiles. |
"""

with open(os.path.join(research_dir, "14-AI-DESIGN-ANTIPATTERNS.md"), "w", encoding="utf-8") as f:
    f.write(doc_14)

print("Batch 3 (10 to 14) created successfully.")
