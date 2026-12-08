export interface ProductDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Desktop' | 'Cloud' | 'Web & Simulation' | 'Developer Tools';
  status: 'Available' | 'Beta' | 'Experimental' | 'In Development' | 'Unverified';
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
  status: 'Active' | 'Experimental' | 'Research' | 'Unverified';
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
    tagline: 'Registro de producto en revisión; distribución no verificada',
    category: 'Desktop',
    status: 'Unverified',
    version: 'Unverified',
    releaseDate: 'Sin verificar',
    architecture: 'Sin verificar contra código o paquete',
    sizeFormatted: 'No public artifact in this repository',
    requirements: [],
    compatibility: 'Sin verificar',
    description:
      'ZenithPulse aparece en los datos del catálogo, pero su código fuente y paquete de distribución no están presentes en este repositorio. Las especificaciones técnicas y el estado de publicación requieren confirmación contra una fuente mantenida del producto.',
    features: ['Las capacidades descritas anteriormente no se han verificado contra código o artefacto disponible.'],
    techStack: [],
    downloadAvailable: false,
    downloadStateNotice: 'No hay un binario público de ZenithPulse en este repositorio. La versión, arquitectura y requisitos quedan pendientes de confirmación.',
    docSlug: 'arquitectura-zenithpulse',
    highlights: [
      { label: 'Estado', value: 'No verificado' },
      { label: 'Paquete', value: 'No disponible' },
      { label: 'Arquitectura', value: 'No verificada' },
      { label: 'Versión', value: 'No verificada' },
    ],
  },
  {
    id: 'prod-alvryx-mcp',
    slug: 'mcp',
    title: 'ALVRYX MCP Suite',
    tagline: 'Implementación y estado de publicación pendientes de verificación',
    category: 'Developer Tools',
    status: 'Unverified',
    version: 'Unverified',
    releaseDate: 'Sin verificar',
    architecture: 'No se encontró código de ejecución aquí',
    sizeFormatted: 'No package found in this repository',
    requirements: [],
    compatibility: 'Sin verificar',
    description:
      'El catálogo incluye una ficha y documentación de ALVRYX MCP Suite, pero este repositorio no contiene su servidor, CLI ni paquete instalable. No es posible verificar aquí las capacidades, transportes, clientes compatibles ni controles de seguridad descritos anteriormente.',
    features: ['La implementación y sus capacidades requieren revisión del código fuente y de una versión distribuida.'],
    techStack: [],
    downloadAvailable: false,
    docSlug: 'alvryx-mcp-guia',
    highlights: [
      { label: 'Estado', value: 'No verificado' },
      { label: 'Implementación', value: 'No encontrada' },
      { label: 'Paquete', value: 'No encontrado' },
      { label: 'Seguridad', value: 'No auditada' },
    ],
  },
  {
    id: 'prod-cold-gas-lab',
    slug: 'cold-gas-lab',
    title: 'Cold-Gas Lab 3D',
    tagline: 'Simulador conceptual 3D de impulso por gas frío',
    category: 'Web & Simulation',
    status: 'Available',
    version: '1.0.0',
    releaseDate: 'Sin verificar',
    architecture: 'Aplicación web Three.js y fuentes en ZIP',
    sizeFormatted: '209.9 KB (ZIP)',
    sha256: '4DCF87E172956C8C7E001C585B8F8326F81509057413E3EA84FD26D59B3CD5AE',
    requirements: [
      'Navegador con soporte WebGL',
      'Node.js y npm para instalar dependencias y compilar el código fuente incluido',
    ],
    compatibility: 'Web; compatibilidad específica pendiente de pruebas',
    description:
      'La aplicación empaquetada utiliza Three.js para mostrar un vehículo procedural y simular el movimiento bajo gravedad, empuje, arrastre y contacto con el suelo. El propio código marca los parámetros de empuje como hipotéticos; los resultados no representan el rendimiento de un sistema físico validado.',
    features: [
      'Motor de simulación en TypeScript con escenarios configurables',
      'Parámetros de empuje identificados como hipotéticos en el código fuente',
      'Modelo de vehículo procedural y visualización de vectores y gráficas',
      'ZIP con aplicación compilada, código fuente y pruebas del motor',
    ],
    techStack: ['TypeScript', 'Three.js 0.180', 'Vite 6', 'WebGL'],
    downloadAvailable: true,
    docSlug: 'cold-gas-lab-guia',
    highlights: [
      { label: 'Estado', value: 'ZIP incluido' },
      { label: 'Tamaño', value: '209.9 KiB' },
      { label: 'Formato', value: 'Web + fuentes' },
      { label: 'Empuje', value: 'Parámetros hipotéticos' },
    ],
  },
  {
    id: 'prod-alvryx-works',
    slug: 'alvryx-works',
    title: 'Alvryx Works',
    tagline: 'Servicio registrado en Render; funciones no verificadas',
    category: 'Cloud',
    status: 'Unverified',
    version: 'Unverified',
    releaseDate: 'Sin verificar',
    architecture: 'Servicio de Render separado; implementación no auditada aquí',
    sizeFormatted: 'Hosted service',
    requirements: [],
    compatibility: 'Sin verificar',
    description:
      'Render informa de un servicio llamado Alvryx Works y muestra su estado como activo. En esta revisión, la petición HTTP al dominio agotó el tiempo de espera; sus rutas, comportamiento, autenticación, versión y capacidades no se han confirmado.',
    features: ['Servicio listado en Render; funcionalidad de la aplicación pendiente de verificación.'],
    techStack: ['Render service listing'],
    downloadAvailable: false,
    externalUrl: 'https://alvryx-works.onrender.com',
    docSlug: 'alvryx-creador',
    highlights: [
      { label: 'Estado en Render', value: 'Activo al 6 nov 2026' },
      { label: 'Servicio web', value: 'Listado' },
      { label: 'Dominio', value: 'Sin respuesta en la comprobación' },
      { label: 'Versión', value: 'No verificada' },
    ],
  },
  {
    id: 'prod-pretext-engine',
    slug: 'pretext',
    title: 'Pretext Editorial Engine',
    tagline: 'Experimento interactivo de composición tipográfica',
    category: 'Developer Tools',
    status: 'Experimental',
    version: 'Experimental',
    releaseDate: 'Sin fecha de versión publicada',
    architecture: 'Componente React con Canvas 2D',
    sizeFormatted: 'Integrado en ALVRYX',
    requirements: [
      'Entorno de navegador con soporte para HTML5 Canvas 2D context',
      'React 19 / Next.js 16 para integración del área interactiva',
    ],
    compatibility: 'Demostración incluida en /showcase',
    description:
      'Experimento en navegador que mide palabras con Canvas 2D y recalcula saltos de línea alrededor de una forma móvil. No se han publicado comparaciones de rendimiento ni mediciones de reflow.',
    features: [
      'Medición de texto a través de Canvas 2D',
      'Composición alrededor de un obstáculo móvil',
      'Controles interactivos para explorar la disposición',
    ],
    techStack: ['TypeScript', 'Canvas 2D API', 'React'],
    downloadAvailable: false,
    downloadStateNotice:
      'Pretext es un experimento incluido en esta interfaz. No se distribuye por separado y no cuenta con pruebas de rendimiento publicadas.',
    docSlug: 'motor-pretext-tipografia',
    highlights: [
      { label: 'Estado', value: 'Experimental' },
      { label: 'Rendimiento', value: 'No medido' },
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
    status: 'Unverified',
    summary:
      'El catálogo enumera Arc Token Studio, pero no se encontró una implementación del laboratorio en este repositorio.',
    details:
      'Los detalles anteriores sobre ajuste de parámetros, clasificación de resortes y exportación de tokens no tienen un componente o paquete de respaldo en este repositorio.',
    problemStatement:
      'La ficha requiere una fuente de implementación antes de documentar su propósito o comportamiento.',
    methodology: [
      'Buscar el repositorio fuente y una versión verificable.',
    ],
    outcomes: [
      'Ningún resultado de producto se declara hasta disponer de la implementación.',
    ],
    techStack: [],
    metrics: [
      { label: 'Estado', value: 'No verificado' },
      { label: 'Implementación', value: 'No encontrada' },
      { label: 'Resultados', value: 'Pendientes' },
    ],
  },
  {
    id: 'proj-pretext-userland-layout',
    slug: 'pretext-userland-layout',
    title: 'Pretext Userland Layout Lab',
    category: 'Typography & Layout',
    status: 'Experimental',
    summary:
      'Experimento interactivo que mide palabras con Canvas 2D y calcula líneas alrededor de un obstáculo móvil.',
    details:
      'Explora una composición de texto en espacio de usuario. El componente mide tokens con Canvas 2D y vuelve a calcular sus líneas cuando cambian el tamaño de letra, el área disponible o el obstáculo interactivo.',
    problemStatement:
      'El ejemplo explora cómo calcular una composición de texto alrededor de un área de exclusión móvil.',
    methodology: [
      'Pre-medición única de palabras y espacios en un contexto Canvas 2D.',
      'Cálculo geométrico de intersección por fila frente a un núcleo circular desplazable.',
      'Renderizado React de las líneas calculadas.',
    ],
    outcomes: [
      'Demostración interactiva incluida en la ficha del proyecto.',
      'No se midieron tiempos de ejecución ni rendimiento en distintos dispositivos.',
    ],
    techStack: ['TypeScript', 'Canvas 2D', 'React 19', 'Computational Typography'],
    metrics: [
      { label: 'Medición', value: 'Canvas 2D' },
      { label: 'Composición', value: 'Obstacle-aware' },
      { label: 'Rendimiento', value: 'No medido' },
    ],
    relatedProductSlug: 'pretext',
    sandboxId: 'pretext',
  },
  {
    id: 'proj-lattice-physics-canvas',
    slug: 'lattice-physics-canvas',
    title: 'Cold-Gas Lab · simulación conceptual',
    category: 'Computational Geometry',
    status: 'Experimental',
    summary:
      'Aplicación Three.js con modelo procedural de vehículo y parámetros de empuje que el código marca como hipotéticos.',
    details:
      'El ZIP incluye una aplicación compilada, fuentes TypeScript y pruebas del motor. El modelo simula movimiento bajo parámetros de empuje, gravedad, arrastre y contacto; no se presenta como simulación física validada.',
    problemStatement:
      'Proporcionar una experiencia interactiva de movimiento y visualización con un modelo de propulsión declaradamente hipotético.',
    methodology: [
      'Inspección del código fuente incluido en el ZIP y de sus parámetros declarados.',
      'Comprobación del archivo disponible y cálculo de su SHA-256.',
      'Lectura del archivo de pruebas incluido; sus casos no certifican validez científica.',
    ],
    outcomes: [
      'El ZIP versionado como 1.0.0 está disponible en este repositorio.',
      'El parámetro isHypotheticalThrust aparece activo en la configuración del motor.',
    ],
    techStack: ['TypeScript', 'Three.js', 'Vite', 'WebGL'],
    metrics: [
      { label: 'Motor', value: 'TypeScript' },
      { label: 'Empuje', value: 'Hipotético' },
      { label: 'Paquete', value: 'ZIP 1.0.0' },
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
      'Activos SVG y raster del logotipo ALVRYX integrados en una nueva dirección visual digital.',
    details:
      'El sitio conserva los archivos de marca proporcionados y los aplica sobre una interfaz de grafito, papel cálido, azul ALVRYX y luz fría. No se presenta la dirección digital como una aprobación institucional adicional.',
    problemStatement:
      'Aplicar la marca suministrada a una experiencia web nueva sin reciclar la anterior composición de producto.',
    methodology: [
      'Inspección de los archivos de marca disponibles en public/brand.',
      'Definición de tokens OKLCH para superficies oscuras y claras, azul y acento frío.',
      'Aplicación de tipografía, espaciado y movimiento a las rutas principales.',
    ],
    outcomes: [
      'El logotipo horizontal se muestra en la navegación.',
      'La página de identidad describe la paleta y las decisiones de interfaz observables.',
    ],
    techStack: ['SVG', 'CSS', 'OKLCH', 'Next.js'],
    metrics: [
      { label: 'Marca', value: 'ALVRYX' },
      { label: 'Recursos', value: 'SVG y raster' },
      { label: 'Dirección digital', value: 'Grafito y papel' },
    ],
  },
];

export const CHANGELOG_FEED: ChangelogEntry[] = [];

export const DOCS_ARTICLES: DocArticle[] = [
  {
    slug: 'verificacion-sha256',
    product: 'ALVRYX Platform',
    category: 'Seguridad & Criptografía',
    title: 'Comparar el SHA-256 de un archivo',
    readingTime: '3 min',
    summary:
      'Cómo calcular un hash localmente y compararlo con el valor del ZIP incluido en este repositorio.',
    content: `
# Calcular y comparar un hash SHA-256

SHA-256 produce una huella de 256 bits para los bytes de un archivo. Comparar dos hashes ayuda a detectar si los archivos son distintos. Un hash publicado sin una firma autenticada no demuestra quién creó el archivo ni garantiza que sea seguro.

El repositorio incluye un archivo ZIP de Cold-Gas Lab. Su valor de referencia en esta versión se calculó directamente desde el archivo del repositorio y debe actualizarse cuando el ZIP cambie.

## 1. Verificación en Windows (PowerShell)

Abre una terminal de PowerShell y ejecuta:

\`\`\`powershell
Get-FileHash -Path ".\\cold-gas-lab.zip" -Algorithm SHA256
\`\`\`

El resultado muestra 64 caracteres hexadecimales. Compáralos con el valor que aparece en \`/downloads\`.

## 2. Verificación en Linux y macOS

En Linux y macOS puedes utilizar \`sha256sum\` o \`shasum\`:

\`\`\`bash
shasum -a 256 cold-gas-lab.zip
\`\`\`

## 3. Verificación Local en el Navegador (Web Crypto API)

En \`/downloads#verifier\` puedes seleccionar un archivo para calcular su hash con Web Crypto en el navegador. El código procesa los bytes localmente; no envía el archivo al servidor.
    `,
  },
  {
    slug: 'arquitectura-zenithpulse',
    product: 'ZenithPulse',
    category: 'Productos',
    title: 'ZenithPulse: información pendiente de verificación',
    readingTime: '2 min',
    summary:
      'El código fuente y el paquete de distribución no están presentes en este repositorio; las especificaciones anteriores no se pueden validar aquí.',
    content: `
# ZenithPulse: información pendiente de verificación

ZenithPulse aparece en los datos del catálogo de ALVRYX. No se encontró código fuente ni paquete distribuible del producto en este repositorio.

## Afirmaciones retiradas

La descripción anterior contenía datos sobre WASAPI, FFT, WinUI, uso de CPU, tamaño del ejecutable y requisitos de Windows. No fue posible verificarlos contra código, una compilación ni una fuente mantenida del producto, por lo que se retiraron.

## Para completar la ficha

Se requiere una ubicación de código fuente y una versión o artefacto verificable. Hasta entonces, no se deben utilizar aquí las especificaciones anteriores como requisitos de compra o distribución.
    `,
  },
  {
    slug: 'alvryx-mcp-guia',
    product: 'ALVRYX MCP',
    category: 'Infraestructura',
    title: 'ALVRYX MCP Suite: estado de documentación',
    readingTime: '2 min',
    summary:
      'Qué puede verificarse desde este repositorio y qué evidencia falta antes de documentar instalación, transportes e integraciones.',
    content: `
# ALVRYX MCP Suite: estado de documentación

El repositorio contiene una ficha de producto y esta página documental. No contiene el código fuente del servidor, la CLI ni un paquete instalable de ALVRYX MCP Suite.

## Capacidades no verificadas

Las versiones anteriores de esta página mencionaban comandos, transportes, clientes compatibles, controles de acceso y registros de auditoría. Esos detalles no se pudieron comprobar con el contenido disponible y se retiraron hasta revisar una implementación concreta.

## Evidencia necesaria para completar la guía

- Repositorio fuente y revisión o tag asociado a una versión.
- Paquete publicado, instrucciones de instalación y hashes calculados desde el artefacto.
- Inventario real de herramientas, transportes, autenticación y permisos.
- Pruebas de compatibilidad y modelo de amenazas.
- Procedimiento de configuración, actualización y solución de problemas comprobado.

Hasta que esa evidencia esté disponible, no presentes estados comerciales ni capacidades del producto como verificados. Usa el canal de contacto para reportar correcciones o información del producto.
    `,
  },
  {
    slug: 'cold-gas-lab-guia',
    product: 'Cold-Gas Lab 3D',
    category: 'Productos',
    title: 'Cold-Gas Lab: contenido del paquete y límites del modelo',
    readingTime: '3 min',
    summary:
      'Qué contiene el ZIP del repositorio y qué advertencias aparecen en el código de simulación.',
    content: `
# Cold-Gas Lab: contenido del paquete y límites del modelo

El ZIP disponible contiene una aplicación web compilada, fuentes TypeScript, dependencias Three.js/Vite y pruebas del motor. La interfaz presenta un vehículo procedural y escenarios de movimiento con parámetros de masa, empuje, gravedad y resistencia.

## El empuje es hipotético

El modelo de parámetros declara \`isHypotheticalThrust: true\`. Esto significa que los valores de propulsión se deben tratar como controles de simulación, no como mediciones de hardware ni predicciones de un sistema de propulsión validado. El nombre del producto y los valores que muestra la interfaz no acreditan validez científica.

## Ejecutar la aplicación

1. Descarga \`cold-gas-lab.zip\` desde \`/downloads\`.
2. Si quieres comparar el archivo con el ZIP de este repositorio, calcula SHA-256 con la herramienta local o con \`Get-FileHash -Algorithm SHA256 <archivo.zip>\`.
3. Extrae el archivo. Las instrucciones de desarrollo, scripts y dependencias se encuentran en su \`package.json\`.

Las pruebas incluidas en el ZIP verifican parte del comportamiento del motor. No constituyen validación física del modelo ni certificación de sus resultados.
    `,
  },
  {
    slug: 'motor-pretext-tipografia',
    product: 'Pretext',
    category: 'Infraestructura',
    title: 'Pretext: composición tipográfica experimental',
    readingTime: '4 min',
    summary:
      'Cómo funciona el prototipo de composición incluido en el sitio y qué límites tiene la medición mostrada.',
    content: `
# Pretext: composición tipográfica experimental

El componente Pretext incluido en este repositorio mide tokens con Canvas 2D y los distribuye en líneas alrededor de una forma móvil. La demostración se puede manipular en /showcase y en la ficha del proyecto.

## Qué hace el código

1. Divide un pasaje de texto en tokens y mide sus anchos con \`CanvasRenderingContext2D.measureText()\` después del montaje.
2. Observa el ancho del área con \`ResizeObserver\`.
3. Calcula la posición de las líneas según la posición y el radio de la forma.
4. Consulta el rectángulo del lienzo durante el movimiento del puntero para convertir coordenadas.

El valor de tiempo visible mide el cálculo local de esa renderización. No es una comparación de rendimiento ni una medición estable, y no demuestra cero reflows del navegador.
    `,
  },
  {
    slug: 'alvryx-creador',
    product: 'ALVRYX Platform',
    category: 'Primeros Pasos',
    title: 'ALVRYX: estructura de este sitio',
    readingTime: '3 min',
    summary:
      'Qué contiene este repositorio y cómo distinguir productos, prototipos y servicios no verificados.',
    content: `
# ALVRYX: estructura de este sitio

Este repositorio contiene una experiencia web construida con Next.js y recursos asociados. La existencia de una ficha en el catálogo no implica que cada producto tenga código, artefacto descargable o servicio comprobado.

## Lo que se puede inspeccionar

- El sitio y sus rutas de presentación.
- Un archivo ZIP de Cold-Gas Lab con aplicación, fuentes y pruebas incluidas.
- Un experimento tipográfico Pretext integrado en la interfaz.
- Fichas de ZenithPulse, ALVRYX MCP Suite y Alvryx Works cuya implementación o disponibilidad no se verificó en esta revisión.

La documentación debe actualizarse cuando se inspeccione la fuente o distribución mantenida de cada producto.
    `,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'identidad-corporativa-alvryx-aerodinamica-arquitectonica',
    title: 'La marca ALVRYX dentro de una interfaz nueva',
    subtitle:
      'Activos gráficos suministrados y decisiones visuales observables en el sitio.',
    date: '2 de Noviembre de 2026',
    readingTime: '4 min',
    category: 'Identidad & Diseño',
    author: 'ALVRYX',
    relatedRoute: '/brand',
    relatedLabel: 'Inspeccionar Dossier de Marca (/brand)',
    summary:
      'Descripción del logotipo existente y de la paleta de interfaz construida alrededor de él, sin atribuir resultados empresariales o aprobación adicional.',
    content: `
## Recurso existente

El archivo vectorial ALVRYX se conserva en public/brand y se usa en la navegación. La página /brand describe cómo se integra en la nueva interfaz.

## Lenguaje de interfaz

La paleta combina grafito, papel cálido, azul de marca y un acento frío. La escala tipográfica y la composición varían entre secciones para dar ritmo sin convertir la página en una cuadrícula repetitiva.

El lenguaje visual del sitio no constituye un manual corporativo aprobado ni una prueba de validación óptica del logotipo.
    `,
  },
  {
    slug: 'distribucion-honesta-y-verificacion-sha256-en-navegador',
    title: 'Cómo comparar el hash SHA-256 del ZIP disponible',
    subtitle:
      'Cálculo local con Web Crypto y límites de lo que un hash permite demostrar.',
    date: '29 de Octubre de 2026',
    readingTime: '4 min',
    category: 'Seguridad',
    author: 'ALVRYX',
    relatedRoute: '/downloads',
    relatedLabel: 'Abrir Centro de Descargas (/downloads)',
    summary:
      'El sitio tiene un ZIP disponible y un calculador local; no se publica aquí una verificación independiente del editor del archivo.',
    content: `
## Comparar archivos

El repositorio incluye un ZIP de Cold-Gas Lab. La página de descargas calcula su SHA-256 y permite compararlo localmente. El valor puede confirmar que dos archivos tienen el mismo contenido; por sí solo no autentica al editor ni certifica seguridad.

## Alcance del catálogo

- El ZIP de Cold-Gas Lab está disponible en /downloads.
- ZenithPulse aparece en el catálogo, pero su fuente y paquete no están presentes aquí; su disponibilidad no se ha verificado.
    `,
  },
  {
    slug: 'simulacion-fisica-y-tipografia-sin-reflow-en-la-web',
    title: 'Dos prototipos web y sus límites documentados',
    subtitle:
      'Cold-Gas Lab declara hipotéticos sus parámetros de empuje; el laboratorio Pretext calcula líneas alrededor de un obstáculo móvil.',
    date: '22 de Octubre de 2026',
    readingTime: '5 min',
    category: 'Investigación',
    author: 'ALVRYX',
    relatedRoute: '/projects',
    relatedLabel: 'Explorar Laboratorio de Proyectos (/projects)',
    summary:
      'Inspección del código disponible en el ZIP Cold-Gas Lab y del componente Pretext incluido en el sitio.',
    content: `
## Un simulador conceptual y un experimento tipográfico

El motor de Cold-Gas Lab contiene la marca \`isHypotheticalThrust: true\`: su empuje no se presenta como una predicción física validada. Pretext mide palabras con Canvas 2D y calcula líneas para una zona de exclusión móvil; aquí no se publican cifras de rendimiento porque no se han medido en distintos dispositivos.
    `,
  },
];

