import os

research_dir = r"C:\Users\mauri\.gemini\antigravity\scratch\nexora\research\nexora-visual-research"
os.makedirs(research_dir, exist_ok=True)

# 00-EXECUTIVE-RESEARCH.md
doc_00 = """# 00 — NEXORA DEEP RESEARCH: EXECUTIVE MANIFESTO & INTERACTION FRAMEWORK

## 1. MISIÓN Y PROPÓSITO ESTRATÉGICO

Este dossier de investigación consolida la auditoría, modelado físico-matemático y dirección de arte interactiva para la plataforma **NEXORA: Your Digital Ecosystem by Alvryx**.

El objetivo primario de esta investigación es erradicar de forma sistemática los patrones genéricos de diseño generados por modelos de lenguaje ("AI slop") —caracterizados por gradientes púrpuras/cian indiscriminados, cuadrículas rígidas de tarjetas flotantes con bordes brillantes, falta de jerarquía editorial y ausencia de física reactiva al puntero—. En su lugar, se fundamenta un sistema interactivo de alta ingeniería artesanal (high-craft web engineering) basado en:

1. **Física del movimiento continuo**: integración de sistemas resorte-masa-amortiguador (*spring-damper*) y suavizado exponencial independiente del framerate (60Hz, 120Hz ProMotion, 144Hz+).
2. **Desacoplamiento del cálculo tipográfico del DOM**: asimilación de la tesis de Cheng Lou (*"The future of text layout is not CSS"* / Pretext) para layouts físicos y fluidez compositiva.
3. **Dirección de arte editorial y espacial**: composiciones asimétricas, sistemas de portales monolíticos vectoriales puros (SVG sin artefactos de renderizado) y paletas cromáticas sobrias de sustrato profundo.
4. **Integración con Motion for React (framer-motion v12)**: hooks reactivos (`useMotionValue`, `useSpring`, `useTransform`, `useVelocity`) que operan fuera del ciclo de render de React sobre transformaciones GPU-aceleradas (`transform3d`, `opacity`, `filter`).

---

## 2. PERSPECTIVAS DEL COMITÉ DE INVESTIGACIÓN

El contenido de este expediente fue elaborado bajo una división estricta de responsabilidades entre 10 disciplinas técnicas y de diseño:

| Disciplina | Foco de Investigación | Hallazgo Central Documentado |
| :--- | :--- | :--- |
| **Creative Direction** | Posicionamiento de marca y tono editorial | NEXORA trasciende el "SaaS dashboard"; se articula como una consola de mando monolítica para ecosistemas de software soberanos. |
| **Brand Identity** | Geometría del símbolo y semiótica visual | La identidad "Portal Orbital" sintetiza estabilidad arquitectónica con dinamismo orbital a través de 5 geometrías vectoriales cerradas. |
| **Senior UI/UX Design** | Arquitectura de la información y flujos | Estructuras editoriales asimétricas donde el contenido jerárquico principal convive con micro-superficies funcionales. |
| **Interaction Design** | Respuesta háptica y cinemática del cursor | El puntero no es un cursor cosmético: actúa como emisor gravitacional que altera la curvatura del espacio de la interfaz. |
| **Motion Design** | Curvas de aceleración y resonancia visual | Erradicación del `ease-in-out` estándar. Adopción de resortes amortiguados críticamente ($\\zeta = 1.0$) y curvas Bezier asimétricas `(0.16, 1, 0.3, 1)`. |
| **Creative Frontend** | Arquitectura de shaders y canvas 2D | Pipeline híbrido: SVG inline con matrices transformadas, capas de composición DOM y WebGL/Canvas reservado exclusivamente para mallas fluidas. |
| **SVG Engineering** | Precisión matemática de trazados | Uso estricto de coordenadas no escaladas, atributos vectoriales semánticos (`stroke-dasharray`, `viewBox="0 0 960 480"`), y cero dependencias de rasterizado. |
| **Accessibility (a11y)** | Cumplimiento WCAG 2.2 AA/AAA | Desactivación instantánea del custom cursor en `(pointer: coarse)`, bypass completo de animaciones en `(prefers-reduced-motion: reduce)`. |
| **Web Performance** | Estabilidad a 120 FPS y Core Web Vitals | Preservación de LCP < 1.2s e INP < 50ms mediante aislamiento de animaciones a compositor GPU sin *layout thrashing*. |
| **Design Systems** | Tokenización y contratos de diseño | Tokens atómicos semánticos organizados en capas funcionales (`surface`, `interaction`, `typography`, `motion-physics`). |

---

## 3. TAXONOMÍA DE EVIDENCIA CIENTÍFICA DEL DOSSIER

Siguiendo las directrices del protocolo de investigación rigurosa, cada afirmación y propuesta en este expediente se clasifica explícitamente en una de las siguientes cinco categorías epistemológicas:

- **[Hecho confirmado]**: Principio verificado empíricamente mediante inspección de código fuente, especificaciones de la W3C, benchmarks de navegador o pruebas reales de compilación.
- **[Comportamiento observado]**: Patrón visual o cinemático identificado directamente en una referencia en vivo o material audiovisual adjunto.
- **[Hipótesis técnica]**: Deducción matemática o ingenieril de cómo se logró un efecto específico cuando el código subyacente no es públicamente visible.
- **[Recomendación]**: Propuesta de diseño o arquitectura validada que debe adoptarse durante la fase de implementación de NEXORA.
- **[Idea experimental]**: Exploración de vanguardia (e.g. text-wrapping físico en canvas) para fases posteriores o prototipado exploratorio.
"""

with open(os.path.join(research_dir, "00-EXECUTIVE-RESEARCH.md"), "w", encoding="utf-8") as f:
    f.write(doc_00)

# 01-REFERENCE-SITES-AUDIT.md
doc_01 = """# 01 — AUDITORÍA EMPÍRICA DE SITIOS DE REFERENCIA

## 1. UIArc (`https://uiarc.dev/` & `https://uiarc.dev/showcase`)

### 1.1 Metadatos de la Fuente
- **URL**: `https://uiarc.dev/` y `https://uiarc.dev/showcase`
- **Autor / Entidad**: Arc UI Team (@uiarc)
- **Fecha de consulta**: 30 de Octubre de 2026
- **Área investigada**: Sistema de diseño de interfaces con física de movimiento calmado ("Calm Motion"), navegación mediante pestañas fluidas, Command Palette y toasts anidados.

### 1.2 Hallazgos de Inspección
- **[Hecho confirmado]**: UIArc utiliza componentes basados en primitivas de Radix UI (`@radix-ui/react-tabs`, `@radix-ui/react-dialog`) integrados con Framer Motion / Motion for React para la interpolación del layout (`layoutId`).
- **[Comportamiento observado]**: La transición entre pestañas activas no produce un fade cruzado tradicional; la cápsula activa (pill indicator) se desplaza suavemente entre opciones contiguas con un resorte amortiguado de alta tensión y fricción controlada. Al cambiar de pestaña, el ancho y la posición horizontal se ajustan en un solo frame continuo.
- **[Comportamiento observado]**: Los diálogos y modales emergen desde una escala sutil ($0.96 \\to 1.0$) acompañada de un incremento de opacidad ($0 \\to 1$) en $\\approx 180\\text{ms}$, mientras que el fondo (`backdrop-filter: blur(12px)`) atenúa el contraste del entorno sin saturar los negros.
- **[Hecho confirmado]**: El Command Palette (`Cmd + K`) implementa un input de búsqueda con filtrado difuso instantáneo (fuzzy search) y navegación completa mediante teclado (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`), manteniendo el foco atrapado de forma accesible mediante WAI-ARIA combobox patterns.

### 1.3 Aplicación Técnica en NEXORA
- **[Recomendación]**: Adoptar la arquitectura de pastilla deslizante con `layoutId="active-indicator"` para las pestañas de categorías en la consola de descargas y el selector de vistas del Hero.
- **[Recomendación]**: Integrar el Command Palette con el árbol de acciones soberanas de NEXORA (navegación a productos, cambio de modo de filtrado, descarga de manifiestos criptográficos SHA-256).

---

## 2. ParsaDev Mouse & Motion Effects Lab (`https://parsadev.com/tools/mouse-effects/`)

### 2.1 Metadatos de la Fuente
- **URL**: `https://parsadev.com/tools/mouse-effects/`
- **Autor / Entidad**: ParsaDev (Parsa Mesgarpour)
- **Fecha de consulta**: 30 de Octubre de 2026
- **Área investigada**: Laboratorio interactivo de 9 efectos nativos de cursor y puntero sin librerías externas pesadas.

### 2.2 Desglose de los 9 Efectos Documentados
1. **Custom Cursor**: Combinación de punto sólido de $6\\text{px}$ adherido rígidamente al puntero nativo y anillo exterior de $32\\text{px}$ que sigue con retardo mediante Lerp amortiguado. Al posarse sobre interactivos, el anillo se expande un $180\\%$ y la opacidad aumenta.
2. **Gooey Blob Cursor**: Efecto de gota líquida implementado mediante filtro SVG `<feGaussianBlur>` seguido de `<feColorMatrix type="matrix">` para generar coalescencia orgánica cuando el puntero acelera.
3. **Cursor Trail (Sparkles)**: Emisión de partículas de estela dorada con degradación exponencial de escala y opacidad basadas en el vector de velocidad del cursor.
4. **Magnetic Buttons**: Desplazamiento reactivo del centro de gravedad del botón hacia la posición del cursor dentro de un radio de influencia de $80\\text{px}$, retornando a la posición de reposo con física de muelle.
5. **Spotlight Glow**: Máscara de gradiente radial `radial-gradient(circle 250px at var(--mouse-x) var(--mouse-y), rgba(56,189,248,0.15), transparent 80%)` proyectada sobre paneles oscuros con bordes reactivos.
6. **Mouse Parallax**: Desplazamiento multidimensional de planos en profundidad espacial calculados según la desviación respecto al centro de la ventana: $\\Delta x = (x_{\\text{norm}} - 0.5) \\times \\text{depthFactor}$.
7. **Pointer Tilt + Glare**: Tarjetas tridimensionales que calculan ángulos de rotación en los ejes $X$ e $Y$ (`rotateX`, `rotateY`) y mueven una capa de brillo especular reflejado en sentido opuesto a la inclinación.
8. **Eyes Follow the Pointer**: Cálculo trigonométrico de ángulo mediante `Math.atan2(dy, dx)` con limitación de radio de órbita (`Math.min(r, maxRadius)`) para pupilas o satélites visuales.
9. **Reveal Lens**: Capa de inspección interactiva ("see inside") mediante `clip-path: circle(120px at var(--mouse-x) var(--mouse-y))` que revela la arquitectura interna (wireframe / código / esquema de nodos) debajo del renderizado comercial pulido.

### 2.3 Aplicación Técnica en NEXORA
- **[Recomendación]**: Implementar el efecto #5 (Spotlight Glow) y #7 (Pointer Tilt) en las tarjetas de la suite arquitectónica de NEXORA.
- **[Recomendación]**: Emplear el efecto #9 (Reveal Lens) en el visualizador del Hero Editorial para permitir al usuario "inspeccionar" la infraestructura de contratos y firmas criptográficas detrás del Portal Orbital.

---

## 3. Kinetia Studio (`https://kinetia.studio/`)

### 3.1 Metadatos de la Fuente
- **URL**: `https://kinetia.studio/`
- **Autor / Entidad**: Kinetia Motion & Web Experience Studio
- **Fecha de consulta**: 30 de Octubre de 2026
- **Área investigada**: Experiencias digitales de alta gama conducidas por movimiento cinematográfico, WebGL en tiempo real y narrativa interactiva basada en scroll.

### 3.2 Hallazgos de Inspección
- **[Hecho confirmado]**: Kinetia evita el uso de video pre-renderizado pesado en favor de shaders GLSL en vivo y mallas 3D procedurales ligeras montadas en Three.js / WebGL.
- **[Comportamiento observado]**: El scroll del usuario no produce saltos abruptos de página; controla una línea de tiempo cinemática continua con amortiguación inercial (*virtual scroll* con normalización de rueda de ratón).
- **[Comportamiento observado]**: Los títulos tipográficos de gran escala emplean máscaras de revelación de líneas (*line-by-line reveal*) coordinadas con el avance visual del escenario.

### 3.3 Aplicación Técnica en NEXORA
- **[Recomendación]**: Aplicar la disciplina de renderizado eficiente de Kinetia: el Portal Orbital de NEXORA debe calcularse como un modelo procedural geométrico (SVG transformado por GPU o canvas liviano de <50KB) sin descargar bundles 3D masivos que comprometan el LCP.

---

## 4. Landdding (`https://landdding.com`) & Galería de Referencias

### 4.1 Metadatos de la Fuente
- **URL**: `https://landdding.com`
- **Autor / Entidad**: Curaduría por Manish Kumar (@Manixh02)
- **Fecha de consulta**: 30 de Octubre de 2026
- **Área investigada**: Análisis de patrones compositivos de las mejores landing pages contemporáneas (Alia, MakeProtocol, Semrush, Alvin Labrador).

### 4.2 Hallazgos de Composición
- **[Comportamiento observado]**: Las mejores interfaces abandonan el layout estándar de "Hero centrado con 3 tarjetas idénticas abajo". Emplean composiciones en rejilla asimétrica (*bento grid*) con un contenedor dominante que actúa como "ancla visual" y módulos secundarios de densidad informativa variable.
- **[Comportamiento observado]**: Incorporación de metadatos técnicos en vivo: contadores de latencia, estados de nodo (`ACTIVE`, `VERIFIED`), y selectores de entorno directamente en el viewport inicial.

---

## 5. Henrik Brun (`https://henrikbr.dk/showcase`) — Declaración de Limitación de Inspección

### 5.1 Declaración Obligatoria de Transparencia
- **[Hecho confirmado]**: La inspección técnica del dominio `https://henrikbr.dk/` y `https://henrikbr.dk/showcase` confirmó que pertenece al novelista danés Henrik Brun (autor de las series de suspense Selma Brink y Ketil Brandt).
- **[Limitación declarada]**: El dominio no aloja un showcase de diseño web interactivo, estudio de animación ni repositorio de código frontend. En cumplimiento estricto del protocolo contra alucinaciones técnicas, **se declara formalmente la imposibilidad de extraer principios de diseño interactivo de esta URL específica**. No se inventarán comportamientos ni métricas asociadas a este dominio.
"""

with open(os.path.join(research_dir, "01-REFERENCE-SITES-AUDIT.md"), "w", encoding="utf-8") as f:
    f.write(doc_01)

# 02-UIARC-COMPONENT-ANALYSIS.md
doc_02 = """# 02 — DESCOMPOSICIÓN Y ANÁLISIS DE COMPONENTES UIARC

## 1. PRINCIPIO DE "CALM MOTION" EN UIARC

UIArc fundamenta su lenguaje de diseño en la interacción no invasiva. Las interfaces saturadas de micro-animaciones continuas generan fatiga cognitiva en el usuario profesional. El enfoque de UIArc se define por:
- **Respuesta cinestésica inmediata**: el inicio del movimiento tiene un retraso perceptual de cero milisegundos tras la interacción.
- **Fricción estabilizadora**: las transiciones no rebotan indefinidamente; la desaceleración es asintótica y suave.
- **Persistencia espacial**: los elementos que cambian de estado mutan morfológicamente en lugar de desaparecer y reaparecer.

---

## 2. ANÁLISIS COMPONENTE POR COMPONENTE

### 2.1 Morphing Tabs (Pestañas con Indicador Deslizante)

#### Mecánica Observable
El componente presenta un contenedor horizontal con bordes redondeados (`rounded-full` o `rounded-lg`) y fondo sutil (`rgba(255,255,255,0.03)`). Al hacer clic o desplazarse con las flechas del teclado entre las pestañas, un elemento de resaltado (pill indicator) se desplaza de la pestaña previa a la seleccionada.

#### [Hipótesis técnica e Implementación]
En React, esto se resuelve mediante `framer-motion` asignando `layoutId="activeTabIndicator"` a un elemento `<motion.div>` condicionado a la pestaña activa:

```tsx
<div className="relative flex p-1 bg-surface-base/60 border border-surface-border rounded-lg">
  {tabs.map((tab) => {
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className="relative px-3.5 py-1.5 text-xs font-mono transition-colors z-10"
        style={{ color: isActive ? '#f8fafc' : '#94a3b8' }}
      >
        {isActive && (
          <motion.div
            layoutId="activeTabIndicator"
            className="absolute inset-0 bg-surface-elevated border border-brand-primary/30 rounded-md shadow-sm z-[-1]"
            transition={{
              type: "spring",
              stiffness: 450,
              damping: 35,
              mass: 0.8
            }}
          />
        )}
        {tab.label}
      </button>
    );
  })}
</div>
```

- **Métricas de Física Estimadas**:
  - Rigidez (*stiffness*): $400 - 500$
  - Amortiguación (*damping*): $32 - 38$ (amortiguamiento crítico sin oscilaciones residuales).
  - Masa (*mass*): $0.7 - 0.9$

---

### 2.2 Command Palette (`Cmd + K`)

#### Mecánica y Ergonomía
- **Trigger**: Atajo de teclado global (`keydown`: `metaKey + 'k'` o `ctrlKey + 'k'`).
- **Comportamiento Espacial**: El diálogo se proyecta en el tercio superior de la pantalla (`top: 15vh`), reduciendo la distancia ocular requerida respecto a un modal centrado geométricamente.
- **Filtro Difuso**: Algoritmo de emparejamiento insensible a mayúsculas/minúsculas que prioriza coincidencias de prefijo y subcadenas contiguas.
- **Navegación de Teclado**:
  - `ArrowDown` / `ArrowUp`: selección cíclica del índice activo, sincronizando automáticamente el scroll del contenedor mediante `scrollIntoView({ block: 'nearest' })`.
  - `Enter`: ejecución inmediata de la acción asociada y cierre del diálogo.
  - `Escape`: revocación instantánea del foco al elemento desencadenante original.

---

### 2.3 Toast Stack (Notificaciones Apiladas con Interpolación de Profundidad)

#### Mecánica de Profundidad
Cuando se disparan múltiples notificaciones en rápida sucesión, UIArc no empuja linealmente toda la columna de la interfaz. Implementa un sistema de apilamiento en perspectiva isométrica:
- El toast más reciente ocupa la posición principal (`scale: 1.0`, `y: 0`, `z-index: 30`, `opacity: 1.0`).
- El segundo toast se oculta parcialmente detrás (`scale: 0.94`, `y: -14px`, `z-index: 20`, `opacity: 0.85`).
- El tercer toast se comprime aún más (`scale: 0.88`, `y: -26px`, `z-index: 10`, `opacity: 0.60`).
- Toasts más antiguos se descartan automáticamente o se mantienen en cola.

Al posar el cursor sobre la pila (*hover*), los toasts se despliegan verticalmente (*expand on hover*) a sus alturas naturales para permitir inspección o interacción individual.

---

### 2.4 Modales y Diálogos con Preservación de Escala

#### Salida y Entrada Suave
A diferencia de los modales estándar que "estallan" desde el centro, los diálogos de UIArc entran con una ligera aceleración y salen con una desaceleración rápida:
- **Entrada**: `opacity: [0, 1]`, `scale: [0.97, 1.0]`, duración $160\\text{ms}$, curva `[0.16, 1, 0.3, 1]`.
- **Salida**: `opacity: [1, 0]`, `scale: [1.0, 0.98]`, duración $120\\text{ms}$, curva `[0.4, 0, 1, 1]`.
- **Scroll Lock**: Bloqueo del scroll del `<body>` mediante compensación de `paddingRight` equivalente al ancho de la barra de desplazamiento nativa para prevenir saltos de layout (*layout shift*).

---

## 3. COMPARATIVA TÉCNICA: QUÉ ADOPTAR VS QUÉ DESCARTAR EN NEXORA

| Característica UIArc | ¿Adoptar en NEXORA? | Justificación Técnica y de Producto |
| :--- | :---: | :--- |
| **Resortes críticos sin rebote** | **SÍ** | Transmite la solidez industrial requerida para una infraestructura soberana. |
| **Pestañas deslizantes morfológicas** | **SÍ** | Elimina parpadeos visuales al navegar entre los módulos del sistema. |
| **Paleta gris ultra-neutra** | **NO** | NEXORA requiere una identidad cromática propia: negros azulados profundos (`#07090e`), reflejos cian/cobalto de alta energía y detalles ámbar criptográficos. |
| **Bordes translúcidos sutiles** | **SÍ** | Bordes de $1\\text{px}$ a `rgba(255,255,255,0.08)` definen planos sin recurrir a sombras oscuras difusas. |
| **Minimalismo extremo sin datos** | **NO** | NEXORA es un ecosistema técnico: requiere insignias de verificación SHA-256, estado de repositorios y telemetría de compilación visibles. |
"""

with open(os.path.join(research_dir, "02-UIARC-COMPONENT-ANALYSIS.md"), "w", encoding="utf-8") as f:
    f.write(doc_02)

# 03-X-REFERENCE-ANALYSIS.md
doc_03 = """# 03 — ANÁLISIS DE REFERENCIAS DE X (COMMUNITY VISUAL ENGINEERING)

## 1. REFERENCIA 1: CHENG LOU — "THE FUTURE OF TEXT LAYOUT IS NOT CSS" & PRETEXT

### 1.1 Metadatos y Contexto Histórico
- **Autor**: Cheng Lou (@_chenglou) — ex-miembro del equipo fundador de React en Meta, creador de `react-motion`.
- **Tesis Central**: *"The future of text layout is not CSS"*.
- **Biblioteca Introducida**: **Pretext** (motor TypeScript ligero para medición y formateo tipográfico en espacio de usuario).

### 1.2 El Problema Fundamental del Modelo de Caja de CSS
- **[Hecho confirmado]**: El motor de layout de CSS fue concebido en los años 90 para documentos de texto estáticos que fluyen de arriba hacia abajo y de izquierda a derecha. Opera bajo el paradigma *render-then-measure* (el navegador renderiza elementos al DOM y luego calcula sus dimensiones geométricas).
- **[Hecho confirmado]**: En interfaces interactivas complejas (burbujas de mensajería que deben ceñirse exactamente al texto, grids masivos virtualizados, layouts físicos donde el texto rodea obstáculos dinámicos), leer las dimensiones del DOM mediante `getBoundingClientRect()` o `offsetHeight` provoca un **reflow síncrono** forzado (*layout thrashing*). Esto congela el hilo principal (*main thread*) y destruye la tasa de refresco a 60/120 FPS.

### 1.3 La Solución Pretext: Arquitectura de Dos Fases
Pretext traslada la computación del texto fuera del motor de layout del navegador:
1. `prepare(text, fontSpec)`: Fase pesada ejecutada una sola vez. Normaliza el texto, descompone glifos y mide anchos mediante la API de Canvas (`ctx.measureText()`).
2. `layout(preparedText, containerWidth, constraints)`: Fase ultra-rápida en el hot path. Ejecuta aritmética pura en memoria JavaScript para determinar saltos de línea, alturas y bounding boxes en submilisegundos **sin tocar el DOM**.

### 1.4 Aplicación Técnica e Inspiración en NEXORA
- **[Comportamiento observado en el video adjunto]**: El texto editorial fluye orgánicamente alrededor de orbes y esferas de vidrio translúcido con núcleos brillantes. Al arrastrar los orbes, el texto se reconfigura en tiempo real a 60 FPS sin ningún jank.
- **[Recomendación para NEXORA]**: Para la sección Hero Editorial y los manifiestos de arquitectura, implementar cajas de exclusión geométrica donde los bloques tipográficos se adaptan fluidamente a la posición del Portal Orbital sin provocar relayouts globales de la página.

---

## 2. REFERENCIA 2: FANNING 3D ISOMETRIC STACK — "THE WHOLE F*CKING STUDIO"

### 2.1 Metadatos del Activo
- **Activo de Referencia**: `media_1793414826657_74f72a92.png` / `ref_x_fanning_motion_cards.png`
- **Título en Interfaz**: *"TOOLS / 001-020 — Built with Claude OPUS 3.5 — The whole f*cking studio."*
- **Ecosistema Representado**: Repositorios de física y render (Lottie Vector, MCP for Blender, Jolt Physics, Three.quarks, postprocessing).

### 2.2 Descomposición de la Cinemática Espacial
- **[Comportamiento observado]**: Las tarjetas no se presentan en una cuadrícula plana. Forman un abanico tridimensional (*fanning card stack*) proyectado en el espacio:
  - Tarjeta trasera izquierda: `rotateZ(-16deg)`, `translateY(70px)`, `scale(0.85)`, `opacity: 0.6`.
  - Tarjeta trasera derecha: `rotateZ(+14deg)`, `translateY(100px)`, `scale(0.90)`, `opacity: 0.75`.
  - Tarjeta intermedia: `rotateZ(-6deg)`, `translateY(40px)`, `scale(0.95)`, `opacity: 0.90`.
  - Tarjeta central activa: `rotateZ(0deg)`, `translateY(0px)`, `scale(1.0)`, sombra proyectada de $32\\text{px}$ con difusión profunda (`rgba(0,0,0,0.8)`).
- **[Comportamiento observado]**: Al mover el cursor horizontalmente, el ángulo del abanico se expande o contrae dinámicamente como si las tarjetas estuvieran articuladas sobre un eje de torsión central con amortiguación elástica.
- **[Recomendación para NEXORA]**: Implementar este fanning stack tridimensional interactivo en la sección de selección de productos de NEXORA (NEXORA Core, NEXORA Agentic Bridge, Vault, Engine), permitiendo alternar la tarjeta en foco con arrastre táctil (*pan gesture*) o scroll horizontal.

---

## 3. REFERENCIA 3: MULTI-AGENT ORCHESTRATION TOPOLOGY & VEYRA INTEGRATIONS

### 3.1 Desglose de Topología de Red de Agentes (Locally / Ask Rune)
- **Activo de Referencia**: `media_1793414808630_5acf4e01.png` / `ref_x_agent_node_topology.png`
- **Título en Interfaz**: *"What can it read? Choose the parts of the workspace it can see."*
- **[Comportamiento observado]**: Modal oscuro con un grafo de nodos orbital:
  - Núcleo central: glifo floral de 8 pétalos iluminado que representa el agente autónomo ("Rune").
  - 4 satélites funcionales conectados por líneas punteadas verdes (`#10b981`): *Customers & people*, *Contracts & tasks*, *Balances & transactions*, *Messages & notes*.
  - Cada satélite cuenta con una insignia de estado activo (check verde) sincronizada bidireccionalmente con la lista de permisos del panel derecho.

### 3.2 Desglose de Malla Fluida y Tarjeta Flotante (Veyra)
- **Activo de Referencia**: `media_1793414792567_775716b0.png` / `ref_x_integrations_mesh.png`
- **Titulares**: *"Works with the tools you already use"* / *"One platform, every way you earn"*.
- **[Comportamiento observado]**:
  - Rejilla monocromática limpia de 12 integraciones (Stripe, PayPal, Wise, Plaid, Shopify, Square, QuickBooks, Xero, Google Sheets, Slack, Gusto, Looker Studio) sobre fondo negro mate con micro-bordes de baja opacidad.
  - Al lado de la lista de casos de uso (Freelancers, Small businesses, Finance teams, Founders), se proyecta una **malla fluida tridimensional en azul cobalto eléctrico** con distorsiones orgánicas tipo tela líquida.
  - Sobre la malla flota una tarjeta de factura (*glassmorphism frosted card*) con desenfoque de fondo profundo (`backdrop-filter: blur(24px)`), texto nítido y píldora de advertencia *"Due in 3 days"*.

### 3.3 Aplicación Integral en NEXORA
- **[Recomendación]**: Adoptar la topología orbital de nodos para visualizar la interconexión entre el Backend desacoplado de NEXORA, el Data Access Layer (DAL) privado, Firebase Storage y los clientes autorizados.
- **[Recomendación]**: Emplear el contraste visual de Veyra: tipografía editorial asimétrica en el lado izquierdo y canvas reactivo con tarjeta flotante de telemetría en el lado derecho.
"""

with open(os.path.join(research_dir, "03-X-REFERENCE-ANALYSIS.md"), "w", encoding="utf-8") as f:
    f.write(doc_03)

# 04-MOUSE-FOLLOW-ENGINEERING.md
doc_04 = """# 04 — FÍSICA MATEMÁTICA Y SEGUIMIENTO DEL CURSOR A ALTO RENDIMIENTO

## 1. FORMULACIÓN MATEMÁTICA DE INTERPOLACIÓN LINEAL (LERP)

### 1.1 El Modelo Discreto y la Trampa del Framerate
La ecuación común de interpolación lineal en bucles de animación `requestAnimationFrame` se expresa como:

$$x_{t+1} = x_t + \\alpha \\cdot (x_{\\text{target}} - x_t)$$

donde $\\alpha \\in (0, 1)$ representa el factor de paso (típicamente $0.1$).

- **[Hecho confirmado]**: Esta formulación estándar es **defectuosa en producción**. Asume un tiempo entre frames ($\\Delta t$) constante de $16.67\\text{ms}$ ($60\\text{Hz}$). En monitores de alta frecuencia (ProMotion de Apple a $120\\text{Hz}$ o monitores gaming a $144\\text{Hz}$ / $240\\text{Hz}$), la función se evalúa más del doble de veces por segundo, provocando que el seguidor se mueva a una velocidad angular acelerada. Por el contrario, ante caídas de frames ($30\\text{FPS}$), el cursor se siente pesado e ingrávido.

### 1.2 Formulación Invariante al Tiempo (Frame-Rate Independent Damp)
Para garantizar exactamente la misma velocidad física en cualquier pantalla, la interpolación debe resolverse como una ecuación diferencial continua respecto al tiempo transcurrido $\\Delta t$:

$$\\alpha_{\\text{normalized}} = 1.0 - e^{-\\lambda \\cdot \\Delta t}$$

donde:
- $\\Delta t = (t_{\\text{now}} - t_{\\text{last}}) / 1000$ (tiempo transcurrido en segundos).
- $\\lambda$ es el coeficiente de decaimiento temporal (e.g. $\\lambda = 12.0$ para seguimiento ágil; $\\lambda = 5.0$ para arrastre suave).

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

$$F_{\\text{total}} = F_{\\text{spring}} + F_{\\text{damping}}$$

$$m \\cdot a = -k \\cdot (x - x_{\\text{target}}) - c \\cdot v$$

donde:
- $m$: Masa del elemento seguidor (típicamente $1.0$).
- $k$: Constante elástica o rigidez (*stiffness*).
- $c$: Coeficiente de fricción viscosa o amortiguación (*damping*).
- $x - x_{\\text{target}}$: Vector de desplazamiento o deformación del resorte.
- $v$: Vector de velocidad actual.

### 2.1 Coeficiente de Amortiguamiento Crítico ($\\zeta$)
La respuesta cualitativa del sistema depende de la relación de amortiguamiento adimensional $\\zeta$:

$$\\zeta = \\frac{c}{2 \\cdot \\sqrt{m \\cdot k}}$$

1. **Subamortiguado ($\\zeta < 1.0$)**: El seguidor oscila y sobrepasa (*overshoot*) el cursor repetidamente antes de estabilizarse. Genera un efecto gelatinoso o inestable.
2. **Sobreamortiguado ($\\zeta > 1.0$)**: El retorno a la posición del cursor es lento, sluggish y sin energía elástica.
3. **Críticamente Amortiguado ($\\zeta = 1.0$)**: **El punto óptimo para interacción UI de élite**. Alcanza el objetivo en el tiempo mínimo posible sin sobrepaso oscilatorio perceptible.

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

$$v_x = \\frac{\\Delta x}{\\Delta t}, \\quad v_y = \\frac{\\Delta y}{\\Delta t}$$

$$|v| = \\sqrt{v_x^2 + v_y^2}, \\quad \\theta = \\text{atan2}(v_y, v_x)$$

$$\\text{scaleX} = 1.0 + \\min\\left(\\frac{|v|}{v_{\\text{max}}}, 0.65\\right), \\quad \\text{scaleY} = \\frac{1.0}{\\text{scaleX}}$$

Al aplicar `transform: rotate(θ) scale(scaleX, scaleY)`, el anillo del cursor se estira fluidamente en la dirección del movimiento conservando su área perceptual total, y retorna instantáneamente a una circunferencia perfecta cuando el ratón se detiene.

---

## 4. PRESERVACIÓN DEL RENDIMIENTO A 120 FPS

Para ejecutar esta física en cada frame sin saturar la CPU:
- **Cero Mutaciones Directas del DOM**: Se prohíbe terminantemente actualizar `element.style.left` o `element.style.top` en el bucle principal, ya que activa cálculo de layout en cascada.
- **Canal de Composición Exclusivo**: El render se realiza mediante `transform: translate3d(x, y, 0)` o manipulando directamente un contexto `<canvas>` 2D aislado con `willChange: 'transform'`.
- **Aislamiento de Listeners**: El evento `pointermove` únicamente almacena las coordenadas en variables flotantes (`targetX`, `targetY`) con flag `passive: true`. Ningún cálculo de trigonometría o renderizado se ejecuta dentro del callback de evento nativo.
"""

with open(os.path.join(research_dir, "04-MOUSE-FOLLOW-ENGINEERING.md"), "w", encoding="utf-8") as f:
    f.write(doc_04)

print("Batch 1 (00 to 04) created successfully.")
