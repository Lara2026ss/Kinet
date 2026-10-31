# Análisis Arquitectónico y Forense de UIArc (Arc UI)
## Proyecto: NEXORA v3.4 — Reference-Driven Visual Reinvention
**Fecha:** 2026-10-31  
**URL de Referencia:** https://uiarc.dev/  
**Repositorio Abierto:** `yuri-xyz/ui-library-arc`  
**Licencia:** MIT (Núcleo Abierto) / Pro (Bloques comerciales)

---

## 1. Misión y Filosofía de UIArc

UIArc se define como una biblioteca de componentes y bloques para React y Next.js diseñada con una premisa central: **"Calm Motion"** (movimiento sereno basado en física de resortes). A diferencia de las bibliotecas de componentes convencionales que recurren a animaciones CSS rígidas con duraciones fijas o curvas de bezier poco naturales, UIArc incorpora física de resortes interrumpibles directamente en el ADN de cada componente.

### Principios Fundamentales:
1. **Interruptible Springs (Resortes Interrumpibles):** Si el usuario cambia de dirección o retira el cursor a mitad de una animación, el componente no se reinicia ni salta abruptamente; conserva su velocidad actual y se redirige con suavidad hacia el nuevo estado objetivo.
2. **Diseño Silencioso y Preciso:** Sin efectos exagerados ni rebotes caricaturescos. El movimiento acompaña la comprensión espacial del usuario sin distraer de la tarea.
3. **Integración con Shadcn y Tailwind:** Construido sobre tokens semánticos compatibles con `shadcn/ui`, permitiendo adopción modular archivo por archivo sin añadir dependencias pesadas innecesarias.
4. **Accesibilidad Nativa:** Tratamiento automático de `prefers-reduced-motion` para usuarios que solicitan movimiento reducido, sustituyendo transiciones físicas por cambios inmediatos o disoluciones ultra-cortas.

---

## 2. Inspección del Sistema de Movimiento de Arc UI

### 2.1. Configuración de Resortes y Tokens de Movimiento (`motion.theme.ts`)
Arc UI estandariza cuatro perfiles dinámicos principales:

| Perfil | Masa (mass) | Rigidez (stiffness) | Amortiguación (damping) | Caso de Uso |
| :--- | :--- | :--- | :--- | :--- |
| **Snap** | `0.6` | `380` | `26` | Switches, toggles, checkboxes, micro-indicadores |
| **Gentle** | `1.0` | `220` | `24` | Diálogos modales, menús desplegables, tooltips |
| **Lively** | `0.8` | `280` | `20` | Tarjetas interactivas, elevación en hover, badges |
| **Ambient** | `1.2` | `120` | `28` | Transiciones de página, fondos dinámicos, scroll suave |

### 2.2. Curvas de Easing CSS Equivalentes
Para transiciones que no requieran evaluación por fotograma en JavaScript, UIArc define variables CSS globales:
- `--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.12)`
- `--ease-smooth: cubic-bezier(0.16, 1, 0.3, 1)`
- `--duration-spring: 320ms`
- `--duration-calm: 450ms`

---

## 3. Auditoría del Endpoint MCP de UIArc (`https://uiarc.dev/api/mcp`)

Durante la inspección de red ejecutada por Antigravity en esta sesión, se comprobó el comportamiento del servidor MCP de Arc UI:
- **Petición GET:** Responde `HTTP 405 Method Not Allowed`, confirmando que el protocolo requiere llamadas POST JSON-RPC.
- **Petición POST (Initialize JSON-RPC 2.0):** Responde con código de error `-32001` y mensaje:
  ```json
  {
    "jsonrpc": "2.0",
    "id": null,
    "error": {
      "code": -32001,
      "message": "Sign in to use the Arc MCP server. Your MCP client opens the sign-in page; a free account is enough. Setup: https://uiarc.dev/docs/ai#mcp",
      "data": { "docs": "https://uiarc.dev/docs/ai#mcp" }
    }
  }
  ```
- **Conclusión de Integración:** El servidor MCP oficial de UIArc está protegido por autenticación OAuth de usuario. Dado que los componentes centrales y sus patrones de código son abiertos (MIT) y están documentados en su repositorio público y showcase, la adopción técnica para NEXORA se realizará mediante la transposición limpia de sus componentes y fórmulas de resorte directamente en el código fuente de Next.js/React 19, garantizando autonomía total, cero dependencias frágiles externas y compilación nativa en Turbopack.

---

## 4. Selección de Componentes UIArc para NEXORA v3.4

Para evitar saturación y mantener coherencia editorial con la identidad de Alvryx y el monograma `N×A`, se seleccionan los siguientes componentes de alta fidelidad:

1. **Morphing Segmented Control / Pill Navigation:** Navegación en cápsula flotante con indicador deslizante continuo para vistas y filtros.
2. **Interruptible Spring Button:** Botón con compresión táctil y respuesta háptica visual en `onMouseDown`/`onMouseUp`.
3. **Calm Dropdown & Flyout Menu:** Menú desplegable con entrada desacoplada (escala inicial `0.97`, opacidad `0` a `1`, resorte de amortiguación crítica).
4. **Interactive Bento Feature Card:** Tarjetas de producto con foco perimetral y elevación de profundidad sutil (`z-index` y sombra multicapa difusa).
5. **Fluid Accordion / Drawer:** Despliegue de contenido de soporte y FAQs con cálculo dinámico de altura animada sin saltos.
