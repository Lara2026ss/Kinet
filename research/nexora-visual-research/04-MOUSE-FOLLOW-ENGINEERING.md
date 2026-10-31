# 04 — FÍSICA MATEMÁTICA Y SEGUIMIENTO DEL CURSOR A ALTO RENDIMIENTO

## 1. FORMULACIÓN MATEMÁTICA DE INTERPOLACIÓN LINEAL (LERP)

### 1.1 El Modelo Discreto y la Trampa del Framerate
La ecuación común de interpolación lineal en bucles de animación `requestAnimationFrame` se expresa como:

$$x_{t+1} = x_t + \alpha \cdot (x_{\text{target}} - x_t)$$

donde $\alpha \in (0, 1)$ representa el factor de paso (típicamente $0.1$).

- **[Hecho confirmado]**: Esta formulación estándar es **defectuosa en producción**. Asume un tiempo entre frames ($\Delta t$) constante de $16.67\text{ms}$ ($60\text{Hz}$). En monitores de alta frecuencia (ProMotion de Apple a $120\text{Hz}$ o monitores gaming a $144\text{Hz}$ / $240\text{Hz}$), la función se evalúa más del doble de veces por segundo, provocando que el seguidor se mueva a una velocidad angular acelerada. Por el contrario, ante caídas de frames ($30\text{FPS}$), el cursor se siente pesado e ingrávido.

### 1.2 Formulación Invariante al Tiempo (Frame-Rate Independent Damp)
Para garantizar exactamente la misma velocidad física en cualquier pantalla, la interpolación debe resolverse como una ecuación diferencial continua respecto al tiempo transcurrido $\Delta t$:

$$\alpha_{\text{normalized}} = 1.0 - e^{-\lambda \cdot \Delta t}$$

donde:
- $\Delta t = (t_{\text{now}} - t_{\text{last}}) / 1000$ (tiempo transcurrido en segundos).
- $\lambda$ es el coeficiente de decaimiento temporal (e.g. $\lambda = 12.0$ para seguimiento ágil; $\lambda = 5.0$ para arrastre suave).

```ts
// Implementación matemática invariante al tiempo de refresco
export function dampLerp(current: number, target: number, lambda: number, dtSeconds: number): number {
  const factor = 1.0 - Math.exp(-lambda * dtSeconds);
  return current + factor * (target - current);
}
```

---

## 2. SISTEMA FÍSICO RESORTE-MASA-AMORTIGUADOR (SPRING-DAMPER MODEL)

Para conseguir una respuesta orgánica superior a una simple curva de retraso exponencial, el cursor de NEXORA se modela según la segunda ley de Newton aplicada a un oscilador armónico amortiguado:

$$F_{\text{total}} = F_{\text{spring}} + F_{\text{damping}}$$

$$m \cdot a = -k \cdot (x - x_{\text{target}}) - c \cdot v$$

donde:
- $m$: Masa del elemento seguidor (típicamente $1.0$).
- $k$: Constante elástica o rigidez (*stiffness*).
- $c$: Coeficiente de fricción viscosa o amortiguación (*damping*).
- $x - x_{\text{target}}$: Vector de desplazamiento o deformación del resorte.
- $v$: Vector de velocidad actual.

### 2.1 Coeficiente de Amortiguamiento Crítico ($\zeta$)
La respuesta cualitativa del sistema depende de la relación de amortiguamiento adimensional $\zeta$:

$$\zeta = \frac{c}{2 \cdot \sqrt{m \cdot k}}$$

1. **Subamortiguado ($\zeta < 1.0$)**: El seguidor oscila y sobrepasa (*overshoot*) el cursor repetidamente antes de estabilizarse. Genera un efecto gelatinoso o inestable.
2. **Sobreamortiguado ($\zeta > 1.0$)**: El retorno a la posición del cursor es lento, sluggish y sin energía elástica.
3. **Críticamente Amortiguado ($\zeta = 1.0$)**: **El punto óptimo para interacción UI de élite**. Alcanza el objetivo en el tiempo mínimo posible sin sobrepaso oscilatorio perceptible.

```ts
// Parámetros ideales para el cursor orbital de NEXORA:
// k = 300, m = 1.0 -> c_crit = 2 * sqrt(300) ≈ 34.64
export const NEXORA_CURSOR_SPRING_CONFIG = {
  stiffness: 320,
  damping: 35, // zeta ≈ 0.98 (crítico sutil)
  mass: 1.0,
  restDelta: 0.001
};
```

---

## 3. CÁLCULO DE VECTORES DE VELOCIDAD Y DEFORMACIÓN VISUAL

Cuando el cursor humano acelera abruptamente, una esfera rígida parece estática. En el mundo biológico y físico real, los objetos sufren compresión y estiramiento (*squash & stretch*) alineados con el vector de movimiento:

$$v_x = \frac{\Delta x}{\Delta t}, \quad v_y = \frac{\Delta y}{\Delta t}$$

$$|v| = \sqrt{v_x^2 + v_y^2}, \quad \theta = \text{atan2}(v_y, v_x)$$

$$\text{scaleX} = 1.0 + \min\left(\frac{|v|}{v_{\text{max}}}, 0.65\right), \quad \text{scaleY} = \frac{1.0}{\text{scaleX}}$$

Al aplicar `transform: rotate(θ) scale(scaleX, scaleY)`, el anillo del cursor se estira fluidamente en la dirección del movimiento conservando su área perceptual total, y retorna instantáneamente a una circunferencia perfecta cuando el ratón se detiene.

---

## 4. PRESERVACIÓN DEL RENDIMIENTO A 120 FPS

Para ejecutar esta física en cada frame sin saturar la CPU:
- **Cero Mutaciones Directas del DOM**: Se prohíbe terminantemente actualizar `element.style.left` o `element.style.top` en el bucle principal, ya que activa cálculo de layout en cascada.
- **Canal de Composición Exclusivo**: El render se realiza mediante `transform: translate3d(x, y, 0)` o manipulando directamente un contexto `<canvas>` 2D aislado con `willChange: 'transform'`.
- **Aislamiento de Listeners**: El evento `pointermove` únicamente almacena las coordenadas en variables flotantes (`targetX`, `targetY`) con flag `passive: true`. Ningún cálculo de trigonometría o renderizado se ejecuta dentro del callback de evento nativo.
