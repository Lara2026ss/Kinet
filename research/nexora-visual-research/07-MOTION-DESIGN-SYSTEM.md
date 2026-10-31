# 07 — SISTEMA DE DISEÑO CINEMÁTICO & MOTION FOR REACT

## 1. PRINCIPIOS CINEMÁTICOS DE NEXORA

El movimiento en NEXORA no es decorativo; es funcional, sobrio y portador de significado técnico:
1. **Conservación de Masa y Energía**: Los elementos grandes poseen mayor inercia y amortiguación que las micro-insignias o tooltips.
2. **Direccionalidad y Causalidad**: Cada transición visual tiene un punto de origen explícito (e.g. un menú desplegable nace del botón que lo activó; un diálogo expande su bounding box desde el centro de atención).
3. **Continuidad Espacial Absoluta**: Evitar desapariciones abruptas. Los elementos cambian de posición mediante interpolación de layout compartida (`layoutId`).

---

## 2. CATÁLOGO DE CURVAS DE ACELERACIÓN CÚBICA (CUBIC BEZIER)

En sustitución de las curvas predeterminadas del navegador (`ease`, `linear`, `ease-in-out`), NEXORA define tres curvas propietarias fundamentadas en la física de interfaces contemporáneas:

```css
:root {
  /* Curva Calm Precision: Ideal para modales, paneles laterales y transiciones de ruta */
  --ease-calm: cubic-bezier(0.16, 1.0, 0.3, 1.0);

  /* Curva Kinetic Snap: Ideal para botones magnéticos, tooltips y retroalimentación activa */
  --ease-snap: cubic-bezier(0.22, 1.0, 0.36, 1.0);

  /* Curva Sharp Exit: Cierre veloz de diálogos y descarte de notificaciones */
  --ease-exit: cubic-bezier(0.4, 0.0, 1.0, 1.0);
}
```

- **`--ease-calm` `(0.16, 1.0, 0.3, 1.0)`**: Acelera violentamente durante los primeros $30\text{ms}$ para dar sensación de respuesta inmediata, y dedica el $80\%$ del tiempo restante a una desaceleración hiperbólica suave.
- **`--ease-snap` `(0.22, 1.0, 0.36, 1.0)`**: Mantiene tensión constante y se fija al valor final con firmeza milimétrica.

---

## 3. INTEGRACIÓN CON MOTION FOR REACT (FRAMER-MOTION V12)

### 3.1 Comportamiento Reactivo Fuera del Ciclo de Render
El uso de `useState` para animaciones continuas guiadas por cursor está estrictamente vetado en NEXORA porque re-ejecuta la función del componente a 60/120 Hz, invalidando el árbol de React y destruyendo el rendimiento.

El estándar es utilizar `useMotionValue` acoplado a `useSpring` y `useTransform`:

```tsx
import { useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";

export function usePointerPhysics() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Física de resorte amortiguada
  const springX = useSpring(mouseX, { stiffness: 320, damping: 35, mass: 1 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 35, mass: 1 });

  // Detección de velocidad para deformación de squash & stretch
  const velX = useVelocity(springX);
  const velY = useVelocity(springY);

  const speed = useTransform([velX, velY], ([vx, vy]) => {
    return Math.sqrt((vx as number) ** 2 + (vy as number) ** 2);
  });

  const stretch = useTransform(speed, [0, 2000], [1.0, 1.45]);

  return { mouseX, mouseY, springX, springY, stretch };
}
```

---

## 4. GESTIÓN ACCESIBLE DE REDUCCIÓN DE MOVIMIENTO

NEXORA respeta incondicionalmente la preferencia del usuario configurada en su sistema operativo (`prefers-reduced-motion: reduce`).

```tsx
import { useReducedMotion } from "motion/react";

export function useAccessibleTransition(standardTransition: object) {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return {
      duration: 0.01,
      ease: "linear"
    };
  }
  
  return standardTransition;
}
```

En CSS:
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
