# 10 — INGENIERÍA TIPOGRÁFICA, WORDMARK & FLUID SCALE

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

En lugar de saltos bruscos entre breakpoints rígidos (`sm`, `md`, `lg`), la tipografía de NEXORA se calcula como una función continua del ancho del viewport ($W_{\\text{vw}}$), acotada por límites inferior y superior seguros:

$$\text{fontSize} = \text{clamp}\left(S_{\\min}, S_{\\min} + (S_{\\max} - S_{\\min}) \cdot \frac{W_{\\text{vw}} - W_{\\min}}{W_{\\max} - W_{\\min}}, S_{\\max}\right)$$

Con $W_{\\min} = 375\text{px}$ (móvil) y $W_{\\max} = 1440\text{px}$ (escritorio amplio):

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
- **Letra X**: Actúa como el pivote geométrico central del nombre. Los trazos diagonales se cruzan en un ángulo de $54^{\\circ}$, alineándose con los vectores orbitales del isotipo.
- **Letra O**: Círculo geométrico puro con un micro-grosor en el trazo horizontal para armonizar con el anillo del Portal.
- **Letras R y A**: La pata diagonal de la R y el vértice de la A cierran el horizonte visual de la marca con solidez monumental.

### 3.1 Identificación Secundaria Subordinada
Debajo del wordmark principal, el descriptor de procedencia se renderiza a exactamente un $28\%$ del tamaño del glifo mayor:

`YOUR DIGITAL ECOSYSTEM BY ALVRYX`
- Familia: JetBrains Mono
- Peso: Medium (500)
- Tracking: `+0.12em` (espaciado técnico extendido)
- Color: `#94a3b8` (Slate 400) sobre fondo oscuro, evitando contrastes estridentes.

---

## 4. INTEGRACIÓN DE CONCEPTOS DE PRETEXT EN LAYOUTS EDITORIALES

Inspirado en la investigación sobre Cheng Lou y Pretext:
- **[Recomendación]**: Para bloques de texto que conviven con el Portal Orbital en el Hero, la caja de texto utiliza un canal de flotación con `shape-outside: circle(50% at 100% 50%)` y márgenes elásticos. Esto permite que los párrafos se ajusten a la curvatura del monolito visual sin provocar recálculos síncronos del DOM en cada ciclo de animación.
