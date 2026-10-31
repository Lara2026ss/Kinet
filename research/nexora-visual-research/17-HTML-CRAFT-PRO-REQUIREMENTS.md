# 17 — ACTUALIZACIÓN DE DIRECTRICES PARA LA SKILL `html-craft-pro`

## 1. ANTECEDENTES Y PROPÓSITO DE LA ACTUALIZACIÓN

La skill `html-craft-pro` define las directrices maestras de excelencia frontend para proyectos de alta gama. Esta investigación aporta 5 nuevos módulos de conocimiento que deben incorporarse como estándares mandatorios en proyectos futuros:

---

## 2. NUEVOS MÓDULOS OBLIGATORIOS PARA `html-craft-pro`

### Módulo A: Física del Puntero e Invariancia Temporal (Framerate Independence)
- **Directiva**: Queda prohibido el uso de la fórmula lineal fija `x += (target - x) * 0.1` en bucles de animación.
- **Estándar**: Toda interpolación de seguimiento debe calcularse mediante decaimiento exponencial continuo respecto a $\Delta t$:
  `factor = 1.0 - Math.exp(-lambda * dt)`.
- **Amortiguación**: Las oscilaciones deben calibrarse en la región de amortiguamiento crítico ($\\zeta \approx 0.95 - 1.0$) para evitar rebotes que degraden la percepción de agilidad de la interfaz.

### Módulo B: Principio Pretext de Medición Fuera del DOM
- **Directiva**: Vetado el uso reiterado de `getBoundingClientRect()` o lecturas síncronas de propiedades de layout dentro de listeners de movimiento o callbacks de animación.
- **Estándar**: Las mediciones geométricas deben precalcularse en memoria o mediante Canvas `measureText()` una sola vez, ejecutando la actualización del layout mediante aritmética pura y transformaciones GPU.

### Módulo C: CSS Houdini `@property` y Container Queries
- **Directiva**: No recurrir a trucos de superposición de 5 `<div>` transparentes para lograr gradientes animados.
- **Estándar**: Registrar formalmente variables CSS tipadas con `@property syntax: "<angle>"` o `"<number>"` y delegar la interpolación al compositor nativo del navegador. Emplear Container Queries (`@container`) para el diseño modular de tarjetas.

### Módulo D: Erradicación Sistemática de Antipatrones de IA ("Anti-AI Slop Rubric")
- **Directiva**: Antes de certificar una interfaz, someterla a la rúbrica de 10 puntos de `14-AI-DESIGN-ANTIPATTERNS.md`.
- **Criterio de Rechazo**: Si la interfaz contiene orbes flotantes sin función, destellos `✨` decorativos, gradientes púrpuras indiscriminados o prosa vacía, el trabajo debe considerarse no aprobado visualmente.

### Módulo E: Compatibilidad de Puntero y Accesibilidad Motriz
- **Directiva**: Todo sistema de cursor personalizado debe autodesactivarse en dispositivos con `pointer: coarse` y bypass completo en `prefers-reduced-motion: reduce`.
