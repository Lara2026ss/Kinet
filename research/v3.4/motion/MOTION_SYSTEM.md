# Sistema de Movimiento Cinemático y Física de Resortes v3.4
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Referencia Técnica:** UIArc (Arc UI) Calm Motion Architecture
**Fecha:** 2026-10-31  

---

## 1. Filosofía de Movimiento: "Calm Motion & Interruptible Physics"

En NEXORA v3.4, el movimiento no es un adorno superpuesto ni un conjunto de efectos lineales rígidos. Constituye el lenguaje físico mediante el cual la interfaz comunica peso, resistencia, cercanía y estado.

### Principios Fundamentales:
1. **Resortes Interrumpibles (Interruptible Springs):** Toda animación gobernada por resortes conserva su vector de velocidad si el usuario cambia de interacción antes de que el movimiento concluya. Nunca se reinicia desde cero ni causa saltos visuales.
2. **Respeto Ergonómico:** Las transiciones de micro-interacción duran menos de 180ms para garantizar inmediatez, mientras que las transiciones espaciales estructurales emplean amortiguación crítica para evitar rebotes distractores.
3. **Optimización de GPU:** Solo se animan propiedades de composición pura (`transform`, `opacity`). Prohibido animar `width`, `height`, `top` o `margin` directamente en bucles de render.

---

## 2. Perfiles de Resorte Estandarizados (Tokens de Movimiento)

| Perfil | Masa ($m$) | Rigidez ($k$) | Amortiguación ($c$) | Easing CSS Equivalente | Aplicación Primaria |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Snap** | `0.6` | `380` | `26` | `cubic-bezier(0.2, 0.9, 0.3, 1.15)` | Switches, checkboxes, pestañas de navegación |
| **Gentle** | `1.0` | `220` | `24` | `cubic-bezier(0.16, 1, 0.3, 1)` | Modales, flyouts, menús desplegables |
| **Lively** | `0.8` | `280` | `20` | `cubic-bezier(0.175, 0.885, 0.32, 1.12)` | Tarjetas Bento en hover, elevación de badges |
| **Ambient** | `1.2` | `120` | `28` | `cubic-bezier(0.25, 1, 0.5, 1)` | Fondos de gradiente, scroll guiado, espectrograma |

---

## 3. Implementación en Código (Motion para React / Tailwind)

### 3.1. Variantes de Transición en Motion (Framer Motion / Motion)
```typescript
export const nexoraMotion = {
  snap: {
    type: "spring",
    mass: 0.6,
    stiffness: 380,
    damping: 26,
  },
  gentle: {
    type: "spring",
    mass: 1.0,
    stiffness: 220,
    damping: 24,
  },
  lively: {
    type: "spring",
    mass: 0.8,
    stiffness: 280,
    damping: 20,
  },
  ambient: {
    type: "spring",
    mass: 1.2,
    stiffness: 120,
    damping: 28,
  },
};
```

### 3.2. Clases Utilitarias CSS Complementarias (`globals.css`)
```css
:root {
  --ease-nexora-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-nexora-snap: cubic-bezier(0.2, 0.9, 0.3, 1.15);
  --duration-instant: 120ms;
  --duration-calm: 320ms;
  --duration-scenic: 600ms;
}

.transition-calm {
  transition: transform var(--duration-calm) var(--ease-nexora-spring),
              opacity var(--duration-calm) var(--ease-nexora-spring),
              border-color var(--duration-calm) var(--ease-nexora-spring),
              background-color var(--duration-calm) var(--ease-nexora-spring);
}
```

---

## 4. Protocolo de Movimiento Reducido (`prefers-reduced-motion`)

Para dar estricto cumplimiento a las directivas de accesibilidad WCAG 2.1:
1. En caso de detectarse `@media (prefers-reduced-motion: reduce)`, todas las traslaciones espaciales (`translate`, `scale`, `rotate`) quedan anuladas (`transform: none !important`).
2. Las transiciones de visibilidad se reducen a disoluciones de opacidad ultra-rápidas (`transition: opacity 100ms ease-out`).
3. Los elementos cinemáticos continuos (como partículas, ondas o espectrogramas dinámicos) se congelan en un estado estático representativo y nítido.
