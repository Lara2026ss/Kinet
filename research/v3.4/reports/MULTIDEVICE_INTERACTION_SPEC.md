# Especificación de Interacción Multidispositivo v3.4
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Fecha:** 2026-10-31  
**Estándar:** WCAG 2.1 AA / Ergonómico Adaptativo

---

## 1. Filosofía de Entrada Dual: Puntero Fino vs. Interacción Táctil

Las interfaces de escritorio y los dispositivos móviles no difieren únicamente en el ancho en píxeles de su pantalla; difieren en su modo fundamental de interacción física:

1. **Escritorio (Puntero Fino & Ratón):**
   - Alta precisión de selección (cursor de 1px).
   - Capacidad de pre-interacción (*hover state* y proximidad antes del clic).
   - Espacio amplio para disposiciones multifocales y Bento Grids enriquecidos.
2. **Móvil (Contacto Táctil & Pulgar):**
   - Precisión limitada por el tamaño de la yema del dedo (área de contacto de 8-10mm).
   - Inexistencia de hover real (el toque dispara `pointerdown` y `click` simultáneamente).
   - Zona de alcance ergonómico concentrada en el tercio inferior de la pantalla.

---

## 2. Directivas Específicas para Escritorio (Desktop & Laptop)

- **Seguimiento de Cursor y Spotlight Perimetral:**
  - Habilitado exclusivamente en entornos con `@media (hover: hover) and (pointer: fine)`.
  - El spotlight calcula las coordenadas relativas del ratón sobre la tarjeta y actualiza `--mouse-x` y `--mouse-y` para un gradiente radial sutil (`rgba(224, 86, 43, 0.12)`).
- **Magnetic Buttons:**
  - Los botones primarios aplican un desplazamiento elástico amortiguado hacia el centro del puntero cuando este entra en un radio de 40px (desplazamiento máximo de 6px).
- **Flyouts y Mega-Menú:**
  - Despliegue guiado con retardo de gracia de 150ms para evitar cierres accidentales al mover el ratón en diagonal.

---

## 3. Directivas Específicas para Móvil y Tablet (Touchscreens)

- **Áreas Táctiles Mínimas (Touch Targets):**
  - Todo botón, enlace, selector, pestaña o campo interactivo debe tener un área de contacto mínima garantizada de **`44×44px`** (mediante padding o pseudo-elementos invisibles expandidos).
- **Desactivación de Efectos Dependientes de Cursor:**
  - Quedan estrictamente deshabilitados los listeners de `mousemove` continuos y los efectos magnéticos en pantallas táctiles, eliminando sobrecarga en el hilo principal y estados hover atascados tras pulsar.
- **Navegación Móvil Ergonómica (Drawer Inferior):**
  - El menú de navegación se despliega desde la parte inferior de la pantalla en forma de hoja deslizable (*bottom drawer*), facilitando la navegación con una sola mano.
- **Prevención Absoluta de Scroll Horizontal:**
  - Garantía de `max-w-full overflow-x-hidden` en el contenedor raíz y `w-full` en todos los bloques internos para evitar cualquier desbordamiento accidental en 360px o 390px.

---

## 4. Matriz de Adaptabilidad por Viewport

| Viewport | Ancho de Prueba | Disposición de Navegación | Estructura de Bento Grid | Comportamiento Táctil |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop 1440** | `1440×900` | Dock superior flotante completo + HUD | 3 columnas asimétricas (`col-span-8` + `col-span-4`) | Puntero fino, magnetic, spotlight |
| **Laptop 1280** | `1280×800` | Dock superior compacto con enlaces directos | 3 columnas proporcionadas | Puntero fino, spotlight suave |
| **Tablet 1024/768** | `1024×768` / `768×1024` | Menú responsive híbrido con toggle | 2 columnas colapsables | Táctil / Puntero según dispositivo |
| **Mobile 390** | `390×844` | Barra superior compacta con botón drawer | 1 columna apilada verticalmente | Táctil puro, áreas ≥ 44px, bottom sheet |
| **Compact 360** | `360×740` | Barra ultra-compacta, tipografía escalada | 1 columna con márgenes seguros (16px) | Táctil puro, padding optimizado |
