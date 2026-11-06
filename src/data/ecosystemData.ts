export interface ProductDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Desktop' | 'Cloud' | 'Web & Simulation' | 'Developer Tools';
  status: 'Available' | 'Beta' | 'Experimental' | 'In Development';
  version: string;
  releaseDate: string;
  architecture: string;
  sizeFormatted: string;
  sha256?: string;
  requirements: string[];
  compatibility: string;
  description: string;
  features: string[];
  techStack: string[];
  downloadAvailable: boolean;
  downloadStateNotice?: string;
  externalUrl?: string;
  docSlug?: string;
  highlights: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Design Engineering' | 'Computational Geometry' | 'Geometric Identity & SVG' | 'Typography & Layout';
  status: 'Active' | 'Experimental' | 'Research';
  summary: string;
  details: string;
  problemStatement: string;
  methodology: string[];
  outcomes: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  relatedProductSlug?: string;
  sandboxId?: 'spring' | 'pretext' | 'aperture';
}

export interface ChangelogEntry {
  version: string;
  product: 'ALVRYX Platform' | 'ZenithPulse' | 'Alvryx Works' | 'Cold-Gas Lab 3D' | 'ALVRYX MCP';
  date: string;
  type: 'Major Release' | 'Security & Infrastructure' | 'Engineering Update';
  title: string;
  summary: string;
  changes: string[];
  improvements: string[];
  fixes: string[];
  compatibility: string;
  highlights: string[];
}

export interface DocArticle {
  slug: string;
  product: 'ALVRYX Platform' | 'ZenithPulse' | 'Cold-Gas Lab 3D' | 'Alvryx Works' | 'Pretext' | 'ALVRYX MCP';
  category: 'Primeros Pasos' | 'Seguridad & Criptografía' | 'Productos' | 'Infraestructura';
  title: string;
  readingTime: string;
  summary: string;
  content: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readingTime: string;
  category: 'Arquitectura' | 'Investigación' | 'Identidad & Diseño' | 'Seguridad';
  author: string;
  relatedRoute: string;
  relatedLabel: string;
  summary: string;
  content: string;
}

export const PRODUCTS_CATALOG: ProductDetail[] = [
  {
    id: 'prod-zenithpulse',
    slug: 'zenithpulse',
    title: 'ZenithPulse',
    tagline: 'Audio Telemetry & Sub-Millisecond Native Streaming Hub',
    category: 'Desktop',
    status: 'Beta',
    version: '0.9.4-beta',
    releaseDate: 'Octubre 2026',
    architecture: 'Windows x64 (Unpackaged WinUI 3 / .NET 8)',
    sizeFormatted: '510.5 KB (Binario principal)',
    sha256: '1A6298867499D5BE7EE309D5BFA47E2001CEAFB159508B53F474A07DF8EFAADA',
    requirements: [
      'Windows 10 (build 19041+) o Windows 11 x64',
      '.NET 8.0 Desktop Runtime & Windows App SDK 1.5+',
      'GPU compatible con DirectX 12 para composición de overlay HUD',
      'Dispositivo de salida de audio compatible con WASAPI Loopback',
    ],
    compatibility: 'Windows 10 / 11 (64-bit)',
    description:
      'Aplicación nativa de alto rendimiento desarrollada en C# y Windows App SDK. Captura flujos de audio en modo exclusivo mediante WASAPI, computa espectrogramas FFT en tiempo real con latencia inferior a 1ms y ofrece un overlay HUD discreto con aceleración por hardware DirectX/Composition.',
    features: [
      'Motor de procesamiento FFT con ventana Blackman-Harris de 2048 bins',
      'Integración directa con WASAPI Loopback sin hooks de audio destructivos',
      'Overlay transparente con anclaje magnético y consumo de CPU <1.2%',
      'Soporte nativo para perfiles de atajo global de teclado y transmutación de ganancia',
      'Visualizador vectorial de fase estéreo y correlación espectral',
    ],
    techStack: ['.NET 8', 'C#', 'WinUI 3', 'Windows App SDK', 'DirectX Composition', 'WASAPI'],
    downloadAvailable: false,
    downloadStateNotice:
      'Compilación de depuración interna (Debug). Por seguridad y estabilidad, la descarga pública permanece resguardada hasta la publicación del paquete release con WindowsAppSDKSelfContained generado vía CI/CD.',
    docSlug: 'arquitectura-zenithpulse',
    highlights: [
      { label: 'Estado', value: 'Beta controlada' },
      { label: 'Tamaño', value: '510.5 KB' },
      { label: 'Arquitectura', value: 'Windows x64' },
      { label: 'Versión', value: '0.9.4-beta' },
    ],
  },
  {
    id: 'prod-alvryx-mcp',
    slug: 'mcp',
    title: 'ALVRYX MCP Suite',
    tagline: 'Enterprise Model Context Protocol Server, CLI & Agent Bridges',
    category: 'Developer Tools',
    status: 'Available',
    version: '2.1.0',
    releaseDate: 'Noviembre 2026',
    architecture: 'Multiplataforma (Node.js 22 LTS / Go Runtime)',
    sizeFormatted: '18.4 MB (CLI Bundle)',
    requirements: [
      'Node.js 20+ o binario standalone multiplataforma',
      'Cliente MCP compatible (Antigravity, Claude Desktop, Cursor)',
    ],
    compatibility: 'Windows / macOS / Linux',
    description:
      'Herramienta de infraestructura oficial de ALVRYX bajo el estándar Model Context Protocol (MCP). Proporciona puentes de alta seguridad para la orquestación autónoma de agentes de IA, sincronización de bóvedas en la nube, automatización de sistemas y puentes de red auditados.',
    features: [
      'Protocolo MCP 1.0 estándar con soporte JSON-RPC sobre stdio y HTTP/SSE',
      'Aislamiento de credenciales con control de acceso por roles y registro de auditoría',
      'Adaptadores de sincronización para almacenamiento en la nube y filesystem soberano',
      'CLI interactiva con inspección diagnóstica de endpoints y telemetría de latencia',
      'Cero dependencias invasivas y ejecución con privilegios mínimos garantizados',
    ],
    techStack: ['TypeScript', 'Model Context Protocol', 'Node.js 22', 'Go', 'CLI Automation'],
    downloadAvailable: true,
    docSlug: 'alvryx-mcp-guia',
    highlights: [
      { label: 'Estado', value: 'Disponible' },
      { label: 'Protocolo', value: 'MCP 1.0 JSON-RPC' },
      { label: 'Entorno', value: 'CLI & Servidor' },
      { label: 'Seguridad', value: 'Auditado' },
    ],
  },
  {
    id: 'prod-cold-gas-lab',
    slug: 'cold-gas-lab',
    title: 'Cold-Gas Lab 3D',
    tagline: 'Interactive WebGL Propulsion & Orbital Physics Simulator',
    category: 'Web & Simulation',
    status: 'Available',
    version: '1.2.0',
    releaseDate: 'Agosto 2026',
    architecture: 'Paquete Web Portable & Código Fuente (ZIP)',
    sizeFormatted: '209.9 KB (ZIP)',
    sha256: '4DCF87E1B1D1D2C9794ACF1C67936E7B0EB2DF01DF5322FBF3B59D0EDF8EA5AE',
    requirements: [
      'Navegador moderno con soporte WebGL 2.0 (Chrome, Edge, Firefox, Safari)',
      'Node.js 20+ opcional si se desea recompilar el código fuente Vite/TypeScript incluido',
      'Funciona 100% offline tras descomprimir el archivo ZIP',
    ],
    compatibility: 'Multiplataforma (WebGL / Windows / macOS / Linux)',
    description:
      'Simulador aerotermodinámico y orbital interactivo renderizado en WebGL. Modela la física de expansión isentrópica en toberas de gas frío (N2, He, Argon), calcula impulsos específicos reales y permite pilotar vehículos satelitales en microgravedad con cálculo numérico Runge-Kutta de 4to orden.',
    features: [
      'Integrador numérico Runge-Kutta de 4to orden con paso de tiempo variable',
      'Modelado de toberas convergente-divergentes de Laval con pérdidas por rozamiento',
      'Modos de simulación: Vector de empuje RCS, maniobra orbital Hohmann y desorbitación',
      'Paquete autosuficiente que incluye bundle listo para navegador y código fuente Vite/TS',
      'Sin telemetría externa ni dependencias de servidor: funciona 100% offline',
    ],
    techStack: ['TypeScript', 'WebGL', 'Three.js / Canvas', 'Vite', 'Tailwind CSS', 'KaTeX Math'],
    downloadAvailable: true,
    docSlug: 'cold-gas-lab-guia',
    highlights: [
      { label: 'Estado', value: 'Disponible' },
      { label: 'Tamaño', value: '209.9 KB ZIP' },
      { label: 'Formato', value: 'Web Portable' },
      { label: 'Integridad', value: 'SHA-256 Verif.' },
    ],
  },
  {
    id: 'prod-alvryx-works',
    slug: 'alvryx-works',
    title: 'Alvryx Works',
    tagline: 'Cloud Operations & Live Microservice Telemetry Hub',
    category: 'Cloud',
    status: 'Available',
    version: '1.4.2-prod',
    releaseDate: 'Septiembre 2026',
    architecture: 'Cloud Microservice (Render Enterprise Infrastructure)',
    sizeFormatted: 'Cloud Hosted',
    requirements: [
      'Acceso mediante navegador web moderno o cliente HTTP REST',
      'Firma HMAC-SHA256 para invocación de endpoints de webhooks protegidos',
    ],
    compatibility: 'Web / REST API (Render Cloud)',
    description:
      'Centro de control operativo alojado de forma continua en Render Cloud. Monitorea el estado de servicios distribuidos, gestiona endpoints de salud automatizados, orquesta webhooks de despliegue y proporciona telemetría en tiempo real de la infraestructura de ALVRYX.',
    features: [
      'Monitoreo continuo de uptime con sondeos de salud asíncronos cada 60s',
      'Canal de webhooks autenticados con verificación HMAC SHA-256',
      'Consola de logs unificada con indexación cronológica de eventos',
      'Métricas en vivo de consumo de memoria y tiempos de respuesta de servicio',
      'Topología desacoplada con failover redundante en Render',
    ],
    techStack: ['Node.js 22 LTS', 'TypeScript', 'Render Cloud', 'Fastify', 'Docker', 'REST API'],
    downloadAvailable: false,
    externalUrl: 'https://alvryx-works.onrender.com',
    docSlug: 'alvryx-creador',
    highlights: [
      { label: 'Estado', value: 'En línea' },
      { label: 'Plataforma', value: 'Render Cloud' },
      { label: 'Entorno', value: 'Node.js 22 LTS' },
      { label: 'Versión', value: '1.4.2-prod' },
    ],
  },
  {
    id: 'prod-pretext-engine',
    slug: 'pretext',
    title: 'Pretext Editorial Engine',
    tagline: 'Userland Glyph Measurement & Zero-Reflow Line Breaking Module',
    category: 'Developer Tools',
    status: 'Experimental',
    version: '0.4.0-lab',
    releaseDate: 'Octubre 2026',
    architecture: 'Módulo TypeScript / Canvas 2D & React 19 Runtime',
    sizeFormatted: 'Integrado en ALVRYX',
    requirements: [
      'Entorno de navegador con soporte para HTML5 Canvas 2D context',
      'React 19 / Next.js 16 para integración del área interactiva',
    ],
    compatibility: 'Web Runtime (Integrado en /projects y /products/pretext)',
    description:
      'Implementación experimental en espacio de usuario inspirada en el enfoque de medición tipográfica sin reflujo DOM. Mide el ancho de cada palabra una única vez sobre un contexto Canvas 2D fuera de pantalla y recalcula aritméticamente los saltos de línea alrededor de obstáculos dinámicos.',
    features: [
      'Cálculo aritmético de saltos de línea sin invocar getBoundingClientRect ni forzar layout reflow',
      'Exclusión geométrica en tiempo real alrededor de un obstáculo móvil dentro del flujo editorial',
      'Inspección en vivo de líneas generadas, ancho disponible por fila y tiempo de cómputo en milisegundos',
      'Integrado directamente en el laboratorio de ALVRYX para pruebas interactivas',
    ],
    techStack: ['TypeScript', 'Canvas 2D API', 'React 19', 'Zero-Reflow Layout'],
    downloadAvailable: false,
    downloadStateNotice:
      'Pretext es un motor experimental integrado directamente dentro del runtime web de ALVRYX. No se distribuye como instalador separado; puedes ejecutarlo interactivamente en esta ficha o en el Laboratorio (/projects).',
    docSlug: 'motor-pretext-tipografia',
    highlights: [
      { label: 'Estado', value: 'Experimental' },
      { label: 'DOM Reflows', value: '0 por frame' },
      { label: 'Ejecución', value: 'En navegador' },
      { label: 'Versión', value: '0.4.0-lab' },
    ],
  },
];

export const PROJECTS_CATALOG: ProjectItem[] = [
  {
    id: 'proj-arc-token-studio',
    slug: 'arc-token-studio',
    title: 'Arc Token Studio',
    category: 'Design Engineering',
    status: 'Active',
    summary:
      'Laboratorio reactivo para definir, probar y compilar tokens de movimiento y amortiguamiento crítico con exportación directa a TypeScript.',
    details:
      'Desarrollado para calibrar las curvas de transición y resortes físicos de ALVRYX. Permite ajustar rigidez (stiffness), fricción viscosa (damping) y masa inercial, calculando en tiempo real la relación de amortiguamiento ζ (zeta) y exportando tokens compatibles con Motion.',
    problemStatement:
      'Las animaciones de interfaz suelen definirse mediante duraciones arbitrarias que generan rebotes artificiales o lentitud perceptiva al encadenar microinteracciones.',
    methodology: [
      'Modelado del oscilador armónico amortiguado mediante la relación ζ = c / (2√(m·k)).',
      'Clasificación automática del régimen físico: subamortiguado, críticamente amortiguado (ζ ≈ 1.0) y sobreamortiguado.',
      'Pista interactiva de desplazamiento para verificar visualmente la respuesta táctil antes de fijar el token en producción.',
    ],
    outcomes: [
      'Estandarización de las 4 curvas base del sistema visual de ALVRYX.',
      'Generación instantánea de bloques de configuración TypeScript listos para copiar.',
    ],
    techStack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Motion 12', 'TypeScript'],
    metrics: [
      { label: 'Fidelidad Token', value: 'W3C DTCG' },
      { label: 'Régimen Objetivo', value: 'ζ ≈ 0.98' },
      { label: 'Cómputo', value: '< 1 ms' },
    ],
    sandboxId: 'spring',
  },
  {
    id: 'proj-pretext-userland-layout',
    slug: 'pretext-userland-layout',
    title: 'Pretext Userland Layout Lab',
    category: 'Typography & Layout',
    status: 'Experimental',
    summary:
      'Experimento de composición tipográfica en espacio de usuario que recalcula líneas alrededor de obstáculos móviles con cero reflujos del DOM.',
    details:
      'Explora cómo separar la medición de glifos del motor de layout del navegador. Al almacenar en caché la métrica horizontal de cada token mediante Canvas 2D, el algoritmo distribuye párrafos completos alrededor de geometrías interactivas en fracciones de milisegundo.',
    problemStatement:
      'Consultar repetidamente dimensiones del DOM durante una animación o arrastre provoca layout thrashing y caídas de fotogramas en dispositivos modestos.',
    methodology: [
      'Pre-medición única de palabras y espacios en un contexto Canvas 2D.',
      'Cálculo geométrico de intersección por fila frente a un núcleo circular desplazable.',
      'Renderizado declarativo de líneas calculadas con telemetría de tiempo por iteración.',
    ],
    outcomes: [
      'Flujo editorial interactivo sin bloqueos del hilo principal.',
      'Demostración verificable accesible tanto en el catálogo de proyectos como en la ficha de Pretext.',
    ],
    techStack: ['TypeScript', 'Canvas 2D', 'React 19', 'Computational Typography'],
    metrics: [
      { label: 'DOM Reflows', value: '0' },
      { label: 'Presupuesto Frame', value: '< 0.4 ms' },
      { label: 'Modo', value: 'Interactivo' },
    ],
    relatedProductSlug: 'pretext',
    sandboxId: 'pretext',
  },
  {
    id: 'proj-lattice-physics-canvas',
    slug: 'lattice-physics-canvas',
    title: 'Lattice Physics & De Laval Solver',
    category: 'Computational Geometry',
    status: 'Research',
    summary:
      'Modelado numérico de expansión isentrópica en toberas convergente-divergentes e integración orbital Runge-Kutta de 4to orden.',
    details:
      'Investigación aplicada de física computacional que sustenta el simulador Cold-Gas Lab 3D. Evalúa distintos gases propelentes (N₂, He, Ar) bajo variaciones de presión de cámara para determinar número de Mach de salida, impulso específico y empuje en vacío.',
    problemStatement:
      'Representar fenómenos aerotermodinámicos en la web suele reducirse a animaciones pregrabadas que no responden a parámetros físicos reales.',
    methodology: [
      'Resolución de relaciones isentrópicas según el coeficiente adiabático γ de cada gas.',
      'Integrador numérico RK4 para trayectorias orbitales y control de actitud RCS.',
      'Empaquetado portable sin dependencias de servidor y verificado con SHA-256.',
    ],
    outcomes: [
      'Base matemática del paquete descargable Cold-Gas Lab 3D (209.9 KB ZIP).',
      'Simulador paramétrico en tiempo real integrado en la plataforma ALVRYX.',
    ],
    techStack: ['TypeScript', 'WebGL', 'Runge-Kutta 4', 'Aerothermodynamics'],
    metrics: [
      { label: 'Integrador', value: 'RK4' },
      { label: 'Gases Modelados', value: 'N₂ · He · Ar' },
      { label: 'Paquete ZIP', value: '209.9 KB' },
    ],
    relatedProductSlug: 'cold-gas-lab',
  },
  {
    id: 'proj-portal-orbital-spec',
    slug: 'portal-orbital-spec',
    title: 'Identidad Corporativa ALVRYX (Brand System)',
    category: 'Geometric Identity & SVG',
    status: 'Active',
    summary:
      'Sistema de geometría vectorial y dinámica aerodinámica que construye el isotipo A con trazo curvo y el wordmark institucional de ALVRYX.',
    details:
      'Ingeniería de identidad visual desarrollada a partir de la especificación técnica oficial. Sintetiza la estructura angular arquitectónica de la A con un pliegue superior en azul eléctrico y un trazo curvo dinámico que cruza el vano interior proyectándose hacia el cuadrante superior derecho.',
    problemStatement:
      'Los símbolos tecnológicos complejos suelen empastarse al reducirse a tamaños de favicon (16×16 px) o pierden contraste sobre fondos oscuros o claros.',
    methodology: [
      'Trazado con vectores limpios y versiones raster anti-alias extraídas con precisión.',
      'Variante óptica dedicada para tamaños micro y versión circular con isotipo blanco sobre fondo marino.',
      'Pruebas de contraste sobre Obsidiana (#050811) y Marfil (#F8FAFC).',
    ],
    outcomes: [
      'Isotipo maestro reproducible en header, Hero, login, footer y favicons.',
      'Dossier interactivo completo disponible en /brand.',
    ],
    techStack: ['SVG Compound Paths', 'Optical Scaling', 'Negative Space Geometry', 'Brand Architecture'],
    metrics: [
      { label: 'Escalas Ópticas', value: '16 · 24 · 32 px' },
      { label: 'Gama', value: 'Azul Eléctrico & Marino' },
      { label: 'Fidelidad', value: '100% Canónica' },
    ],
    sandboxId: 'aperture',
  },
];

export const CHANGELOG_FEED: ChangelogEntry[] = [
  {
    version: 'v4.0.0',
    product: 'ALVRYX Platform',
    date: '2 de Noviembre de 2026',
    type: 'Major Release',
    title: 'Transformación integral a plataforma corporativa oficial de ALVRYX Technologies',
    summary:
      'Migración completa de la identidad, catálogo, navegación y presencia visual hacia ALVRYX Technologies como empresa tecnológica matriz, incorporando la suite ALVRYX MCP y consolidando los productos existentes bajo la marca soberana.',
    changes: [
      'Implementación del logotipo corporativo oficial de ALVRYX: A geométrica con trazo dinámico curvo y wordmark estilizado.',
      'Nueva gama cromática en azul eléctrico (#0066FF) y azul marino profundo (#050811).',
      'Integración de ALVRYX MCP Suite como servicio de infraestructura y automatización para agentes de IA.',
      'Reestructuración jerárquica unificada: ZenithPulse, Cold-Gas Lab 3D, Pretext y Alvryx Works bajo la tutela institucional de ALVRYX.',
    ],
    improvements: [
      'Nuevos activos vectoriales limpios y recortes raster con transparencia de alta resolución en /brand.',
      'Optimización de contraste y rendimiento en modo oscuro (#050811) y modo claro (#F8FAFC).',
      'Metadatos SEO y Open Graph actualizados institucionalmente para ALVRYX.',
    ],
    fixes: [
      'Eliminación de referencias dispersas y marcas compitiendo, unificando la navegación bajo ALVRYX.',
    ],
    compatibility: 'Next.js 16 · React 19 · WebGL 2.0 · WCAG 2.2 AA',
    highlights: [
      'Plataforma corporativa oficial de ALVRYX con arquitectura limpia y navegación ejecutiva.',
      'Integración de la suite ALVRYX MCP y preservación íntegra de simuladores de física y herramientas nativas.',
    ],
  },
  {
    version: 'v3.5.0',
    product: 'ALVRYX Platform',
    date: '1 de Noviembre de 2026',
    type: 'Major Release',
    title: 'Arquitectura completa de 10 secciones y catálogo modular',
    summary:
      'Consolidación de las rutas dedicadas para productos, proyectos, documentación y espacio editorial técnico.',
    changes: [
      'Implementación de rutas dinámicas /projects/[slug] para cada proyecto de investigación.',
      'Incorporación del espacio editorial /blog y /blog/[slug] con artículos técnicos verificables.',
    ],
    improvements: [
      'Secuencia de animación de entrada con curva cubic-bezier(0.16, 1, 0.3, 1).',
      'Variantes ópticas de favicon para 16, 24 y 32 px.',
    ],
    fixes: [
      'Alineación y corrección de contraste en controles táctiles móviles.',
    ],
    compatibility: 'Next.js 16 · React 19 · WebGL 2.0',
    highlights: [
      'Arquitectura de navegación fluida con rutas verificadas.',
      'Conservación íntegra de simuladores interactivos (FFT, De Laval, Pretext).',
    ],
  },
  {
    version: 'v0.9.4-beta',
    product: 'ZenithPulse',
    date: '28 de Octubre de 2026',
    type: 'Security & Infrastructure',
    title: 'Auditoría binaria PE/MZ y resguardo de compilación Debug',
    summary:
      'Verificación física del binario nativo de ZenithPulse (510.5 KB) y registro de suma SHA-256 oficial.',
    changes: [
      'Certificación del hash SHA-256 (1A6298867499D5BE7EE309D5BFA47E2001CEAFB159508B53F474A07DF8EFAADA).',
      'Configuración de política de distribución honesta indicando el estado Beta controlada.',
    ],
    improvements: [
      'Validación de cabeceras ejecutables MZ / PE x64 en el validador del servidor.',
    ],
    fixes: [
      'Prevención de descarga accidental de binarios de depuración sin runtime empaquetado.',
    ],
    compatibility: 'Windows 10 / 11 x64 (.NET 8 / WinUI 3)',
    highlights: [
      'Clasificación transparente de ZenithPulse evitando distribuir un binario Debug como instalador final.',
      'Registro inmutable de suma criptográfica SHA-256 para auditoría.',
    ],
  },
  {
    version: 'v1.4.2-prod',
    product: 'Alvryx Works',
    date: '15 de Octubre de 2026',
    type: 'Engineering Update',
    title: 'Telemetría operativa y webhooks firmados en Render Cloud',
    summary:
      'Puesta en marcha y enlace productivo del servicio en la nube Alvryx Works para supervisión de estado y verificación HMAC-SHA256.',
    changes: [
      'Enlace directo con la instancia operativa en Render Cloud (https://alvryx-works.onrender.com).',
      'Sondeos asíncronos de estado y latencia de servicio.',
    ],
    improvements: [
      'Verificación de firmas HMAC-SHA256 en recepción de eventos.',
    ],
    fixes: [
      'Ajuste de timeouts de reconexión en comprobaciones de salud.',
    ],
    compatibility: 'Render Cloud · Node.js 22 LTS · Fastify',
    highlights: [
      'Servicio en línea con respuesta promedio de ~24ms.',
      'Endpoints automatizados de verificación de salud.',
    ],
  },
  {
    version: 'v1.2.0',
    product: 'Cold-Gas Lab 3D',
    date: '20 de Agosto de 2026',
    type: 'Major Release',
    title: 'Publicación del paquete portable WebGL y código fuente Vite/TS',
    summary:
      'Lanzamiento verificable del simulador aerotermodinámico Cold-Gas Lab 3D en paquete ZIP autosuficiente de 209.9 KB.',
    changes: [
      'Inclusión de modelo de tobera convergente-divergente De Laval para N₂, He y Ar.',
      'Integrador orbital Runge-Kutta de 4to orden y código fuente completo en el paquete.',
    ],
    improvements: [
      'Ejecución 100% offline sin llamadas a servidores externos.',
    ],
    fixes: [
      'Estabilización del paso de integración temporal en maniobras de empuje continuo.',
    ],
    compatibility: 'Navegadores con WebGL 2.0 (Offline & Local Dev)',
    highlights: [
      'Paquete ZIP de 209.9 KB disponible para descarga directa y verificación SHA-256.',
      'Hash oficial: 4DCF87E1B1D1D2C9794ACF1C67936E7B0EB2DF01DF5322FBF3B59D0EDF8EA5AE.',
    ],
  },
];

export const DOCS_ARTICLES: DocArticle[] = [
  {
    slug: 'verificacion-sha256',
    product: 'ALVRYX Platform',
    category: 'Seguridad & Criptografía',
    title: 'Verificación de Integridad de Binarios con SHA-256',
    readingTime: '3 min',
    summary:
      'Cómo verificar la autenticidad e integridad de cualquier software descargado desde ALVRYX utilizando PowerShell, Bash o el verificador Web Crypto local.',
    content: `
# Verificación de Integridad con SHA-256

En ALVRYX, la seguridad de la cadena de suministro de software es un principio innegociable. Cada binario o paquete portable publicado en nuestro Centro de Descargas cuenta con una suma criptográfica SHA-256 certificada.

Antes de ejecutar cualquier archivo en tu sistema operativo, recomendamos comprobar que el hash calculado localmente coincida con el reportado en la ficha técnica del producto.

## 1. Verificación en Windows (PowerShell)

Abre una terminal de PowerShell y ejecuta:

\`\`\`powershell
Get-FileHash -Path ".\\cold-gas-lab.zip" -Algorithm SHA256
\`\`\`

El resultado mostrará una cadena de 64 caracteres hexadecimales. Compara este valor con el hash publicado en \`/downloads\`.

## 2. Verificación en Linux y macOS

En terminales UNIX puedes utilizar \`sha256sum\` o \`shasum\`:

\`\`\`bash
shasum -a 256 cold-gas-lab.zip
\`\`\`

## 3. Verificación Local en el Navegador (Web Crypto API)

En la sección \`/downloads#verifier\` puedes seleccionar cualquier archivo de tu equipo para calcular su suma SHA-256 mediante \`crypto.subtle.digest('SHA-256', buffer)\`. El archivo se procesa íntegramente en la memoria local del navegador sin transmitirse por la red.
    `,
  },
  {
    slug: 'arquitectura-zenithpulse',
    product: 'ZenithPulse',
    category: 'Productos',
    title: 'ZenithPulse: Arquitectura de Streaming y Audio Nativo',
    readingTime: '5 min',
    summary:
      'Detalles de ingeniería sobre el motor WASAPI, computación FFT de 2048 bins y el pipeline de renderizado WinUI 3 en .NET 8.',
    content: `
# Arquitectura Técnica de ZenithPulse

ZenithPulse fue concebido por **ALVRYX** para resolver un problema concreto en la monitorización acústica en Windows: visualizar el espectro de frecuencia en tiempo real sin introducir latencia perceptible ni sobrecargar la CPU.

## Especificaciones de Ingeniería

- **Framework de Interfaz:** WinUI 3 sobre Windows App SDK.
- **Runtime:** .NET 8 en arquitectura x64.
- **Consumo de Recursos:** Inferior al 1.2% de CPU en equipos modernos.
- **Captura:** Modo loopback exclusivo WASAPI con buffer circular sin copia intermedia.

\`\`\`
[ WASAPI Loopback Ring Buffer ]
          │
          ▼
[ FFT Math Engine (2048 Bins) ] ── (Blackman-Harris / Hann)
          │
          ▼
[ DirectX Composition Pipeline ]
          │
          ▼
[ WinUI 3 HUD Overlay ]
\`\`\`

## Estado Actual de Distribución

El artefacto actual (\`0.9.4-beta\`, \`510.5 KB\`) corresponde a una compilación de depuración interna. Por responsabilidad técnica, ALVRYX documenta su arquitectura y su suma SHA-256 pero mantiene la descarga directa bloqueada hasta publicar el paquete autónomo de producción.
    `,
  },
  {
    slug: 'alvryx-mcp-guia',
    product: 'ALVRYX MCP',
    category: 'Infraestructura',
    title: 'ALVRYX MCP: Arquitectura y Conectores de Automatización para Agentes',
    readingTime: '5 min',
    summary:
      'Especificación de servidores, herramientas de CLI y protocolos seguros bajo el estándar Model Context Protocol implementado por ALVRYX.',
    content: `
# ALVRYX MCP: Protocolo de Contexto y Automatización

**ALVRYX MCP Suite** proporciona una infraestructura robusta para conectar modelos de inteligencia artificial y agentes autónomos con entornos reales de cómputo, almacenamiento y despliegue.

## Principios de Diseño

1. **Aislamiento de Privilegios:** Cada herramienta expone contratos estrictos mediante esquemas JSON validados.
2. **Transporte Dual:** Compatible tanto con flujos locales vía \`stdio\` como con conexiones remotas seguras mediante Server-Sent Events (SSE).
3. **Criptografía y Auditoría:** Registro inmutable de llamadas con marcas temporales y verificación de integridad.

## Comandos Principales de la CLI

\`\`\`bash
# Iniciar servidor MCP en modo local
alvryx-mcp serve --port 8080

# Diagnóstico de herramientas registradas
alvryx-mcp audit --verbose
\`\`\`
    `,
  },
  {
    slug: 'cold-gas-lab-guia',
    product: 'Cold-Gas Lab 3D',
    category: 'Productos',
    title: 'Cold-Gas Lab 3D: Guía de Uso y Ecuaciones De Laval',
    readingTime: '4 min',
    summary:
      'Parámetros aerotermodinámicos, cálculo de empuje en vacío y ejecución local del paquete portable WebGL.',
    content: `
# Cold-Gas Lab 3D: Simulación Aerotermodinámica

Cold-Gas Lab 3D permite experimentar con la física de propulsión espacial por gas frío. Desarrollado por ALVRYX, utiliza gas comprimido (Nitrógeno, Helio o Argón) expandido a través de una tobera convergente-divergente De Laval para generar empuje controlable sin combustión.

## Ecuaciones de Empuje

El empuje generado en el vacío orbital se modela mediante la relación:

$$F = \\dot{m} V_e + (P_e - P_0) A_e$$

Donde:
- $\\dot{m}$ es el flujo másico de gas ($kg/s$).
- $V_e$ es la velocidad de salida en el plano de escape de la tobera.
- $P_e$ es la presión residual en la salida.
- $P_0$ es la presión ambiente exterior.
- $A_e$ es el área de la sección de salida.

## Ejecución Local y Verificación

1. Descarga el paquete \`cold-gas-lab.zip\` (\`209.9 KB\`) desde \`/downloads\`.
2. Comprueba su suma SHA-256 (\`4DCF87E1B1D1D2C9794ACF1C67936E7B0EB2DF01DF5322FBF3B59D0EDF8EA5AE\`).
3. Descomprime el archivo y abre \`dist/index.html\` en cualquier navegador con WebGL.
    `,
  },
  {
    slug: 'motor-pretext-tipografia',
    product: 'Pretext',
    category: 'Infraestructura',
    title: 'Pretext: Medición de Glifos en Espacio de Usuario sin Reflow DOM',
    readingTime: '4 min',
    summary:
      'Cómo funciona el motor experimental Pretext integrado en ALVRYX para fluir texto alrededor de obstáculos dinámicos en tiempo real.',
    content: `
# Pretext: Composición Tipográfica sin Reflow DOM

Cuando un elemento cambia de posición dentro de un bloque de texto tradicional en el navegador, el motor de renderizado debe invalidar el árbol de layout y recalcular las cajas de línea de manera síncrona.

## Enfoque en Espacio de Usuario

El módulo experimental **Pretext** desarrollado en ALVRYX desacopla la medición del renderizado:

1. **Medición única en Canvas 2D:** Cada palabra del párrafo se mide una sola vez empleando \`ctx.measureText()\` sobre la fuente activa.
2. **Geometría aritmética por fila:** Al mover el núcleo de exclusión con el puntero, el algoritmo calcula para cada banda horizontal qué segmentos quedan libres.
3. **Asignación voraz en memoria:** Las palabras pre-medidas se asignan en microsegundos a los segmentos disponibles sin consultar el DOM.
    `,
  },
  {
    slug: 'alvryx-creador',
    product: 'ALVRYX Platform',
    category: 'Primeros Pasos',
    title: 'ALVRYX: Empresa Tecnológica, Filosofía y Arquitectura Soberana',
    readingTime: '3 min',
    summary:
      'Manifiesto institucional de ALVRYX: sistemas soberanos, computación verificable e independencia tecnológica.',
    content: `
# Manifiesto Corporativo de ALVRYX

**ALVRYX** es una empresa tecnológica orientada a la ingeniería de sistemas soberanos, software de alto rendimiento y computación determinista.

## Áreas de Operación

1. **Software de Escritorio de Alto Rendimiento:** Aplicaciones nativas de baja latencia como **ZenithPulse** optimizadas para hardware moderno.
2. **Simulación Física y Modelado Computacional:** Herramientas web interactivas como **Cold-Gas Lab 3D** con física real de fluidos y mecánica orbital.
3. **Infraestructura de Inteligencia Artificial:** Servidores y herramientas bajo el estándar **Model Context Protocol (ALVRYX MCP)**.
4. **Investigación de Algoritmos Web:** Motores de composición tipográfica con cero reflujos como **Pretext** y laboratoros de física elástica.
    `,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'identidad-corporativa-alvryx-aerodinamica-arquitectonica',
    title: 'Identidad Corporativa de ALVRYX: Precisión Geométrica y Continuidad Dinámica',
    subtitle:
      'Fundamentos del isotipo oficial de ALVRYX: la convergencia entre solidez arquitectónica, aceleración aerodinámica y azules eléctricos.',
    date: '2 de Noviembre de 2026',
    readingTime: '4 min',
    category: 'Identidad & Diseño',
    author: 'ALVRYX Brand & Systems',
    relatedRoute: '/brand',
    relatedLabel: 'Inspeccionar Dossier de Marca (/brand)',
    summary:
      'Análisis técnico de la identidad corporativa de ALVRYX: construcción de la letra A arquitectónica con pliegue superior en azul eléctrico, trazo curvo dinámico supersónico y tipografía institucional.',
    content: `
## La identidad de una empresa tecnológica soberana

Al consolidar la presencia institucional de **ALVRYX**, la dirección de arte estableció un imperativo: el logotipo debía expresar al mismo tiempo solidez estructural y velocidad de ejecución.

## Anatomía del Isotipo Canónico

El símbolo corporativo se articula sobre tres vectores visuales:

- **Estructura A Arquitectónica:** Fustes diagonales limpios en ángulo de precisión que transmiten firmeza y capacidad ingenieril.
- **Pliegue Superior Facetado:** Vértice superior con claroscuro en azul eléctrico vibrante que añade tridimensionalidad y volumen táctil.
- **Trazo Curvo Dinámico (Swoosh):** Una curva aerodinámica que nace en la apertura interior y se proyecta veloz hacia el cuadrante superior derecho, simbolizando la aceleración tecnológica y el avance continuo.

## Rendimiento Multidispositivo

El isotipo cuenta con variantes vectoriales y rasterizadas de alta definición con transparencia alfa perfeccionada, además de la versión emblemática en círculo azul marino con isotipo blanco para entornos de aplicación y accesos directos.
    `,
  },
  {
    slug: 'distribucion-honesta-y-verificacion-sha256-en-navegador',
    title: 'Por qué verificamos cada paquete con SHA-256 y bloqueamos builds de depuración',
    subtitle:
      'Transparencia técnica en el Centro de Descargas de ALVRYX: validación local con Web Crypto API y distinción estricta entre artefactos estables y betas internas.',
    date: '29 de Octubre de 2026',
    readingTime: '4 min',
    category: 'Seguridad',
    author: 'ALVRYX Systems Architecture',
    relatedRoute: '/downloads',
    relatedLabel: 'Abrir Centro de Descargas (/downloads)',
    summary:
      'Explicación de la arquitectura de distribución de ALVRYX: cómo auditamos los paquetes de Cold-Gas Lab 3D y ZenithPulse, y cómo funciona el calculador SHA-256 local en el navegador.',
    content: `
## Honestidad en la distribución de software

En **ALVRYX** aplicamos una regla estricta: solo se habilita la descarga directa cuando el artefacto está empaquetado para uso autónomo y su suma criptográfica ha sido verificada.

## Caso real: Cold-Gas Lab 3D vs ZenithPulse

- **Cold-Gas Lab 3D (v1.2.0):** Su paquete portable de **209.9 KB (ZIP)** incluye tanto la versión compilada WebGL como el código fuente Vite/TypeScript, con suma SHA-256 \`4DCF87E1B1D1D2C9794ACF1C67936E7B0EB2DF01DF5322FBF3B59D0EDF8EA5AE\`. Está habilitado para descarga inmediata.
- **ZenithPulse (v0.9.4-beta):** El binario actual de **510.5 KB** es una compilación de depuración (Debug) que requiere el entorno de desarrollo WinUI 3. En lugar de ocultarlo o servir un archivo que fallaría en equipos de usuario final, documentamos su hash SHA-256 (\`1A6298867499D5BE7EE309D5BFA47E2001CEAFB159508B53F474A07DF8EFAADA\`) y mantenemos su descarga resguardada hasta publicar el instalador self-contained.
    `,
  },
  {
    slug: 'simulacion-fisica-y-tipografia-sin-reflow-en-la-web',
    title: 'Física interactiva y tipografía en espacio de usuario: dentro del Laboratorio ALVRYX',
    subtitle:
      'De las ecuaciones isentrópicas De Laval en Cold-Gas Lab 3D al cálculo de saltos de línea sin reflow DOM con Pretext.',
    date: '22 de Octubre de 2026',
    readingTime: '5 min',
    category: 'Investigación',
    author: 'ALVRYX Research Lab',
    relatedRoute: '/projects',
    relatedLabel: 'Explorar Laboratorio de Proyectos (/projects)',
    summary:
      'Recorrido por los motores interactivos que se ejecutan en vivo dentro de ALVRYX: integración Runge-Kutta 4, espectrogramas FFT de 2048 bins y composición tipográfica aritmética.',
    content: `
## Interfaces que ejecutan modelos reales

Una premisa central de **ALVRYX** es no sustituir el software real por vídeos pregrabados o imágenes estáticas. Cada demostración presente en el sitio responde a cálculos ejecutados en tiempo real en el cliente.
    `,
  },
];
