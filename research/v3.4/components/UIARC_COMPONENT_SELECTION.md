# Selección, Auditoría y Transposición de Componentes UIArc
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Fecha:** 2026-10-31  
**Referencia:** Arc UI Core Library (MIT) & UIArc Showcase  

---

## 1. Criterios de Selección y Evaluación

Para evitar añadir dependencias superfluas o sobrecargar el tiempo de carga del ecosistema NEXORA, cada componente de UIArc evaluado fue sometido a tres pruebas de viabilidad:
1. **Calidad de Movimiento:** ¿Aporta la física de resortes ("Calm Motion") un beneficio tangible a la comprensión del usuario?
2. **Compatibilidad con React 19 y Next.js 16 (Turbopack):** ¿Puede compilarse limpiamente en el entorno de producción sin advertencias de hidratación ni dependencias obsoletas?
3. **Alineación con la Identidad Alvryx:** ¿Encaja de forma natural con el monograma `N×A`, los sustratos obsidiana/marfil y el acento Keystone Copper?

---

## 2. Componentes Seleccionados e Implementados

| Componente UIArc | Rol en NEXORA v3.4 | Perfil de Resorte | Beneficio de Experiencia |
| :--- | :--- | :--- | :--- |
| **Morphing Pill Navigation** | Selector de vistas y pestañas en Homepage, `/products` y `/dashboard` | `Snap` (`m:0.6, k:380, d:26`) | Indicador de foco que se desliza de forma continua entre pestañas sin cortes visuales. |
| **Interruptible Spring Button** | Botones de llamada a la acción primarios y controles de formulario | `Snap` | Reacción táctil inmediata a la pulsación (`scale: 0.98`) con regreso fluido sin oscilaciones residuales. |
| **Interactive Bento Feature Card** | Módulos de producto (`ZenithPulse`, `ColdGasLab`, `KryptonCore`) | `Lively` (`m:0.8, k:280, d:20`) | Elevación sutil en hover, borde con foco de luz perimetral y separación de capas de profundidad. |
| **Fluid Accordion / Drawer** | Preguntas frecuentes (`/faq`) y panel de navegación móvil | `Gentle` (`m:1.0, k:220, d:24`) | Animación de altura basada en contenido real sin saltos de layout (*zero layout shift*). |
| **Calm Dropdown & Flyout** | Menús de opciones de usuario y filtros de documentación | `Gentle` | Despliegue elástico con desenfoque de fondo y opacidad gradual. |

---

## 3. Componentes Rechazados o Descartados

1. **Modales Multi-Capa Anidados:** Rechazados por introducir confusión en la jerarquía de navegación y penalizar la experiencia en pantallas táctiles pequeñas.
2. **Sliders de Carrusel Rígidos con Flechas Flotantes:** Rechazados en favor del Bento Grid estructurado con fanning deck orgánico, que permite al usuario ver todo el contenido sin clics de paginación forzados.
3. **Efectos de Partículas Pesadas en Canvas sin Fallback:** Descartados para no penalizar el tiempo de batería ni la tasa de cuadros por segundo en teléfonos de gama media.

---

## 4. Componentes Diferidos a Futuras Iteraciones

- **Visualizador de Grafos de Microservicios 3D:** Se mantiene en modo diferido hasta la integración del streaming WebSocket de telemetría en tiempo real en la versión v4.0.
