# 05 — CATÁLOGO DE SISTEMAS DE CURSOR Y ESTADOS CONTEXTUALES

## 1. ARQUITECTURA DEL SISTEMA DUAL DE CURSOR

El sistema de cursor para NEXORA abandona el modelo de reemplazo ingenuo. Un cursor personalizado defectuoso añade latencia perceptual perceptible y deteriora la precisión de selección. La arquitectura óptima consiste en un **sistema desacoplado de dos cuerpos**:

1. **Puntero Inmediato (Core Dot)**:
   - Dimensión: Círculo sólido de $5\text{px}$ a $6\text{px}$.
   - Posición: Vinculado rígidamente a las coordenadas $(X, Y)$ del puntero nativo del sistema operativo mediante variables CSS o render inmediato sin amortiguación.
   - Propósito: Garantizar precisión absoluta al hacer clic en controles diminutos (checkboxes, botones de código).

2. **Aura Cinemática Orbital (Trailing Ring / Follower)**:
   - Dimensión en reposo: Diámetro de $28\text{px}$ a $32\text{px}$, borde de $1.25\text{px}$ en color de la marca con opacidad del $40\%$.
   - Posición: Sigue al Puntero Inmediato mediante física resorte-masa-amortiguador ($\\zeta = 0.98$, $\text{stiffness} = 320$, $\text{damping} = 35$).
   - Propósito: Proveer continuidad visual, retroalimentación de velocidad y mutación de estado contextual.

---

## 2. MATRIZ DE ESTADOS CONTEXTUALES DEL CURSOR

El aura no permanece estática: muta de escala, forma, color y modo de fusión según el elemento que subyace al puntero:

| Estado Contextual | Selector Disparador | Dimensión Aura | Opacidad & Color | Modo de Fusión | Comportamiento Especial |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Default (Neutro)** | `body, div, p` | $30\text{px}$ | `rgba(56, 189, 248, 0.35)` | `normal` | Anillo elástico con retraso inercial continuo. |
| **Hover Enlace / Botón** | `a, button, [role="button"]` | $48\text{px}$ | `rgba(56, 189, 248, 0.70)` | `normal` | El anillo se expande y se adhiere magnéticamente al centroide del control. |
| **Hover Card Arquitectura** | `[data-cursor="inspect"]` | $72\text{px}$ | `rgba(255, 255, 255, 0.90)` | `difference` | Invierte el color de fondo y muestra el texto `"INSPECT"` en tipografía mono de $9\text{px}$. |
| **Text Selection (I-Beam)** | `input, textarea, [contenteditable]` | $4\text{px} \times 22\text{px}$ | `rgba(248, 250, 252, 0.90)` | `normal` | El anillo colapsa en una barra vertical parpadeante sin interferir con el texto. |
| **Magnetic Drag / Pan** | `[data-cursor="grab"]` | $40\text{px}$ | `rgba(16, 185, 129, 0.60)` | `normal` | Icono vectorial interno con flechas cardinales (rotación según vector de arrastre). |
| **Terminal / Code Block** | `pre, code` | $26\text{px}$ | `rgba(245, 158, 11, 0.80)` | `screen` | El anillo adquiere forma rectangular rígida con borde punteado monocromático. |
| **Disabled Action** | `[aria-disabled="true"]` | $20\text{px}$ | `rgba(239, 68, 68, 0.40)` | `normal` | El anillo se reduce y muestra una línea diagonal roja de restricción. |

---

## 3. MODOS DE FUSIÓN Y LEGIBILIDAD CROMÁTICA

### 3.1 `mix-blend-mode: difference` vs `exclusion` vs `luminosity`
- **`difference`**: Invierte matemáticamente el color del píxel subyacente ($C_{\\text{out}} = |C_{\\text{top}} - C_{\\text{backdrop}}|$). Excelente sobre fondos blancos y negros puros, pero genera tonalidades verdosas indeseadas sobre gradientes azules o cian saturados.
- **`exclusion`**: Produce menor contraste extremo que `difference`, ofreciendo una inversión más suave en grises medios.
- **`normal` con alfa precalculado**: **[Recomendación para NEXORA]**. Al disponer de una paleta oscura dominante (`#07090e`), el uso de colores luminiscentes calibrados (`#38bdf8` con opacidad del $15\%$ al $40\%$) y desenfoque perimetral sutil (`filter: blur(1px)`) provee una apariencia mucho más técnica y coherente sin artefactos de inversión cromática sucia.

---

## 4. SOPORTE DE ACCESIBILIDAD Y DISPOSITIVOS TÁCTILES

- **[Hecho confirmado]**: Forzar un custom cursor en pantallas táctiles (smartphones, iPads, tablets) genera fantasmas visuales y desconexión motriz, ya que no existe puntero permanente previo al toque.
- **Regla Estricta en Media Queries**:
  El custom cursor debe desactivarse instantáneamente a nivel de CSS y desmontarse del ciclo de eventos en dispositivos con puntero grueso o sin hover primario:

```css
@media (pointer: coarse) or (hover: none) {
  .nexora-cursor-dot,
  .nexora-cursor-ring {
    display: none !important;
  }
  body, * {
    cursor: auto !important;
  }
}
```
