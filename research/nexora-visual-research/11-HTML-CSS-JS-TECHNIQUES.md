# 11 — TÉCNICAS AVANZADAS DE HTML, CSS Y ARQUITECTURA DE INTERACCIÓN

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

En una arquitectura de Bento Grid asimétrica, un mismo componente (e.g. la tarjeta de Producto o la Consola de Lanzamiento) puede ubicarse en una columna que ocupe el $66\%$ del ancho o en un satélite lateral del $33\%$.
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
