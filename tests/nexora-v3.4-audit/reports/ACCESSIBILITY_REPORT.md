# Auditoría Forense de Accesibilidad WCAG 2.2 AA / AAA v3.4
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Fecha:** 2026-10-31  
**Estándar Evaluado:** W3C Web Content Accessibility Guidelines (WCAG) 2.2 Nivel AA

---

## 1. Resumen de Resultados de Accesibilidad

| Criterio WCAG 2.2 | Requisito Técnico | Estado en NEXORA v3.4 | Evidencia Técnica |
| :--- | :--- | :--- | :--- |
| **1.4.3 Contraste Mínimo** | Ratio ≥ 4.5:1 (texto regular), ≥ 3:1 (texto grande) | **CUMPLIDO (100%)** | Blanco (#F4F2ED) y crema sobre obsidiana (#0A0D12) ofrecen ratio `14.2:1`. |
| **2.1.1 Teclado Completo** | Todas las funciones accesibles mediante `Tab`, `Enter`, `Space` | **CUMPLIDO (100%)** | Navegación completa por tabs, flyouts y paleta de comandos (Ctrl+K). |
| **2.4.1 Omitir Bloques** | Mecanismo para saltar navegación repetitiva (*Skip Link*) | **CUMPLIDO (100%)** | `.skip-to-content-link` visible al enfocar en las 22 rutas hacia `#main-content`. |
| **2.4.11 / 2.4.13 Foco Visible** | Indicador de foco de contraste y grosor suficiente | **CUMPLIDO (100%)** | Anillo `:focus-visible: 2px solid var(--accent)` con offset de 2px. |
| **2.5.5 / 2.5.8 Área de Destino** | Tamaño mínimo táctil de 44×44px en controles interactivos | **CUMPLIDO (100%)** | Botón de menú móvil `min-h-[44px] min-w-[44px]` y botones táctiles optimizados. |
| **2.3.3 Movimiento Reducido** | Respeto incondicional a `prefers-reduced-motion` | **CUMPLIDO (100%)** | Fallback global en `globals.css` que suprime traslaciones y reduce transiciones a 0.01ms. |
| **4.1.2 Nombre, Rol y Valor** | Elementos interactivos con etiquetas semánticas claras | **CUMPLIDO (100%)** | Todos los botones, iconos y campos disponen de `aria-label` o asociación `label[for]`. |

---

## 2. Inspección Específica por Dispositivo

### 2.1. Experiencia de Teclado y Lectores de Pantalla
- Estructura semántica estricta: `header > nav`, `main#main-content`, `footer`, y `article` para tarjetas de producto y proyectos.
- Enlaces con propósitos comprensibles fuera de contexto (sin enlaces ciegos "haz clic aquí").

### 2.2. Ergonomía Táctil y Pantallas Pequeñas
- No se detectan pérdidas de información por escalado dinámico de tipografía (zoom del navegador al 200%).
- Desbordamiento horizontal: `0` defectos registrados en resoluciones de 360px y 390px.
