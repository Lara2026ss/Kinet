# 06 — CATÁLOGO DE MICROINTERACCIONES COMPLEJAS

## 1. BOTONES MAGNÉTICOS (MAGNETIC ATTRACTION PHYSICS)

### 1.1 Radio de Captura y Deformación Gravitacional
Un botón magnético ejerce una atracción virtual sobre el cursor cuando este entra en un radio perimétrico $R_{\\text{capture}}$ (típicamente $70\text{px} - 90\text{px}$ desde el centro del botón).

Al mismo tiempo, la masa física del propio botón es atraída hacia el cursor en una fracción controlada para simular tensión elástica:

$$\Delta x = x_{\\text{cursor}} - x_{\\text{center}}, \quad \Delta y = y_{\\text{cursor}} - y_{\\text{center}}$$

$$\text{distance} = \sqrt{\Delta x^2 + \Delta y^2}$$

Si $\text{distance} < R_{\\text{capture}}$:

$$F_{\\text{pull}} = 1.0 - \frac{\text{distance}}{R_{\\text{capture}}}$$

$$T_x = \Delta x \cdot \kappa \cdot F_{\\text{pull}}, \quad T_y = \Delta y \cdot \kappa \cdot F_{\\text{pull}}$$

donde $\kappa \approx 0.35$ es el factor de traslación del elemento (el botón se mueve un máximo del $35\%$ de la distancia al ratón para mantener la usabilidad).

El contenido interno (icono + texto) se desplaza a un ratio superior ($\kappa_{\\text{content}} \approx 0.55$), generando un efecto de profundidad de paralaje interno (*layered magnetic parallax*).

---

## 2. POINTER SPOTLIGHT (GRADIENTES REACTIVOS DE ALTA VELOCIDAD)

### 2.1 La Técnica de Variables CSS Desacopladas
En lugar de re-renderizar componentes de React ante cada movimiento del ratón, el componente padre inyecta dos variables CSS (`--mouse-x` y `--mouse-y`) directamente sobre el nodo del DOM mediante coordenadas locales relativas al contenedor:

```tsx
function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
}
```

En la hoja de estilos, una capa de pseudo-elemento `::before` o `::after` proyecta la máscara de luz:

```css
.spotlight-card::before {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  background: radial-gradient(
    400px circle at var(--mouse-x, -999px) var(--mouse-y, -999px),
    rgba(56, 189, 248, 0.12),
    transparent 80%
  );
  opacity: 0;
  transition: opacity 300ms ease;
  pointer-events: none;
  z-index: 1;
}

.spotlight-card:hover::before {
  opacity: 1;
}
```

- **[Hecho confirmado]**: Al estar gobernado por propiedades personalizadas de CSS (`--mouse-x`, `--mouse-y`) sobre transformaciones y gradientes de GPU, este efecto no desencadena recálculos de layout ni repintados del DOM en el hilo principal.

---

## 3. POINTER TILT & SPECULAR GLARE (INCLINACIÓN 3D CON REFLEJO ESPECULAR)

### 3.1 Cinemática Tridimensional de Tarjeta
Para las tarjetas del Centro de Descargas y la Rejilla Arquitectónica de NEXORA, se implementa una proyección en perspectiva de $1000\text{px}$:

$$\text{rotX} = -\left(\frac{y - y_{\\text{mid}}}{y_{\\text{mid}}}\right) \cdot \theta_{\\text{max}}, \quad \text{rotY} = \left(\frac{x - x_{\\text{mid}}}{x_{\\text{mid}}}\right) \cdot \theta_{\\text{max}}$$

con $\theta_{\\text{max}} = 7^{\\circ}$ para mantener la sobriedad técnica sin distorsiones agresivas.

### 3.2 Capa de Brillo Antagónico (Specular Sheen)
Una capa semi-transparente en modo `mix-blend-mode: overlay` se mueve en dirección opuesta a la inclinación: cuando la tarjeta se inclina hacia la izquierda, el reflejo de luz viaja hacia la derecha con un ángulo de iluminación coherente, simulando una superficie de vidrio templado pulido o panel de policarbonato industrial.

---

## 4. REVEAL LENS (MÁSCARA DE INSPECCIÓN ARQUITECTÓNICA)

### 4.1 Principio Operativo
Inspirado en el efecto de lente de ParsaDev, esta microinteracción permite al usuario "pelar" la superficie estética del producto para revelar el modelo de ingeniería subyacente.
- Capa Superior: Interfaz comercial de usuario (dashboard visual, controles estilizados).
- Capa Inferior: Esquema vectorial esquemático (flujo de tokens, firmas criptográficas Ed25519, conexiones de backend en tiempo real, latencias en ms).
- Mecanismo: Máscara recortada dinámica mediante CSS:
  `clip-path: circle(120px at var(--mouse-x) var(--mouse-y))`

Al pasar el cursor, el círculo revela la ingeniería pura detrás de la promesa visual, cimentando la propuesta de valor de soberanía y transparencia técnica de NEXORA.
