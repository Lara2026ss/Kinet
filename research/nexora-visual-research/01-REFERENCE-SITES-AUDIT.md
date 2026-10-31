# 01 — AUDITORÍA EMPÍRICA DE SITIOS DE REFERENCIA

## 1. UIArc (`https://uiarc.dev/` & `https://uiarc.dev/showcase`)

### 1.1 Metadatos de la Fuente
- **URL**: `https://uiarc.dev/` y `https://uiarc.dev/showcase`
- **Autor / Entidad**: Arc UI Team (@uiarc)
- **Fecha de consulta**: 30 de Octubre de 2026
- **Área investigada**: Sistema de diseño de interfaces con física de movimiento calmado ("Calm Motion"), navegación mediante pestañas fluidas, Command Palette y toasts anidados.

### 1.2 Hallazgos de Inspección
- **[Hecho confirmado]**: UIArc utiliza componentes basados en primitivas de Radix UI (`@radix-ui/react-tabs`, `@radix-ui/react-dialog`) integrados con Framer Motion / Motion for React para la interpolación del layout (`layoutId`).
- **[Comportamiento observado]**: La transición entre pestañas activas no produce un fade cruzado tradicional; la cápsula activa (pill indicator) se desplaza suavemente entre opciones contiguas con un resorte amortiguado de alta tensión y fricción controlada. Al cambiar de pestaña, el ancho y la posición horizontal se ajustan en un solo frame continuo.
- **[Comportamiento observado]**: Los diálogos y modales emergen desde una escala sutil ($0.96 \to 1.0$) acompañada de un incremento de opacidad ($0 \to 1$) en $\approx 180\text{ms}$, mientras que el fondo (`backdrop-filter: blur(12px)`) atenúa el contraste del entorno sin saturar los negros.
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
1. **Custom Cursor**: Combinación de punto sólido de $6\text{px}$ adherido rígidamente al puntero nativo y anillo exterior de $32\text{px}$ que sigue con retardo mediante Lerp amortiguado. Al posarse sobre interactivos, el anillo se expande un $180\%$ y la opacidad aumenta.
2. **Gooey Blob Cursor**: Efecto de gota líquida implementado mediante filtro SVG `<feGaussianBlur>` seguido de `<feColorMatrix type="matrix">` para generar coalescencia orgánica cuando el puntero acelera.
3. **Cursor Trail (Sparkles)**: Emisión de partículas de estela dorada con degradación exponencial de escala y opacidad basadas en el vector de velocidad del cursor.
4. **Magnetic Buttons**: Desplazamiento reactivo del centro de gravedad del botón hacia la posición del cursor dentro de un radio de influencia de $80\text{px}$, retornando a la posición de reposo con física de muelle.
5. **Spotlight Glow**: Máscara de gradiente radial `radial-gradient(circle 250px at var(--mouse-x) var(--mouse-y), rgba(56,189,248,0.15), transparent 80%)` proyectada sobre paneles oscuros con bordes reactivos.
6. **Mouse Parallax**: Desplazamiento multidimensional de planos en profundidad espacial calculados según la desviación respecto al centro de la ventana: $\Delta x = (x_{\text{norm}} - 0.5) \times \text{depthFactor}$.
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
