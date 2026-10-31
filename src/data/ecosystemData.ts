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
  description: string;
  features: string[];
  techStack: string[];
  downloadAvailable: boolean;
  downloadStateNotice?: string;
  externalUrl?: string;
  highlights: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: 'Active' | 'Experimental' | 'Research' | 'Concept';
  summary: string;
  details: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  type: 'Major Release' | 'Security & Infrastructure' | 'Engineering Update';
  title: string;
  summary: string;
  highlights: string[];
}

export interface DocArticle {
  slug: string;
  category: 'Primeros Pasos' | 'Seguridad & Criptografía' | 'Productos' | 'Infraestructura';
  title: string;
  readingTime: string;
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
    highlights: [
      { label: 'Latencia', value: '< 1.0 ms' },
      { label: 'Uso de CPU', value: '~0.8%' },
      { label: 'Arquitectura', value: 'x64 Nativo' },
      { label: 'Distribución', value: 'Pre-Release' },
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
    description:
      'Centro de control operativo alojado de forma continua en Render Cloud. Monitorea el estado de servicios distribuidos, gestiona endpoints de salud automatizados, orquesta webhooks de despliegue y proporciona telemetría en tiempo real de la infraestructura satélite de Alvryx.',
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
    highlights: [
      { label: 'Uptime', value: '99.98%' },
      { label: 'Tiempo Resp.', value: '24 ms' },
      { label: 'Infraestructura', value: 'Render Cloud' },
      { label: 'Monitoreo', value: '24/7 Live' },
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
    highlights: [
      { label: 'Tasa de Cuadros', value: '60 fps' },
      { label: 'Integrador', value: 'RK4 Orbital' },
      { label: 'Formato', value: 'ZIP Portable' },
      { label: 'Integridad', value: 'SHA-256 Verif.' },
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
      'Laboratorio reactivo para definir, probar y compilar tokens de diseño adaptativos con transiciones espaciales continuas.',
    details:
      'Inspirado en la filosofía de interfaces sobrias y de movimiento discreto de UIArc. Permite auditar contrastes WCAG 2.2, calcular curvas bézier de amortiguamiento y exportar variables CSS y módulos de TypeScript en tiempo real.',
    techStack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Framer Motion', 'Web Workers'],
    metrics: [
      { label: 'Fidelidad Token', value: '100% W3C DTCG' },
      { label: 'Generación', value: '< 15 ms' },
    ],
  },
  {
    id: 'proj-lattice-physics-canvas',
    slug: 'lattice-physics-canvas',
    title: 'Lattice Physics Canvas',
    category: 'Computational Geometry',
    status: 'Experimental',
    summary:
      'Motor de física de partículas y deformación de mallas elásticas ejecutado sobre Web Workers y OffscreenCanvas.',
    details:
      'Investigación sobre algoritmos de dinámica basada en posición (PBD) para simular membranas tensadas y estructuras geodésicas en tiempo real dentro del navegador sin bloquear el hilo principal de la interfaz.',
    techStack: ['OffscreenCanvas', 'Web Workers', 'Linear Algebra TS', 'WebGL 2.0'],
    metrics: [
      { label: 'Partículas en Tiempo Real', value: '12,000+' },
      { label: 'Jank de Render', value: '0%' },
    ],
  },
  {
    id: 'proj-portal-orbital-spec',
    slug: 'portal-orbital-spec',
    title: 'Architectural Aperture Brand System',
    category: 'Geometric Identity & SVG',
    status: 'Active',
    summary:
      'Sistema de geometría vectorial en espacio negativo real (fill-rule="evenodd") que construye el emblema monolítico, wordmark y favicons ópticos de NEXORA.',
    details:
      'Construido sobre una retícula de 64×64 unidades con calibración óptica dedicada para escalas de 16px a 512px. Las dos torres biseladas y la viga oblicua central sintetizan el pórtico de ingeniería de NEXORA y la firma de Alvryx.',
    techStack: ['SVG Compound Paths', 'Optical Scaling', 'True Negative Space'],
    metrics: [
      { label: 'Escalabilidad', value: '16px – 512px' },
      { label: 'Peso del Isotipo', value: '0.9 KB' },
    ],
  },
];

export const CHANGELOG_FEED: ChangelogEntry[] = [
  {
    version: 'v3.4.0',
    date: '31 de Octubre de 2026',
    type: 'Major Release',
    title: 'Reference-Driven Visual Reinvention: Architectural Kinetic Precision, UIArc Physics & Multidevice Mastery',
    summary:
      'Reinvención visual y de experiencia de usuario guiada por referencias de vanguardia en X y UIArc: síntesis maestra de precisión monolítica, cadencia asimétrica editorial y reactividad táctil de sustrato en las 22 rutas.',
    highlights: [
      'Dirección de arte Architectural Kinetic Precision: sustratos táctiles procedimentales, iluminación cenital de precisión y monocromo estructurado con pasadores Keystone Copper (#C86D51 / #E0562B).',
      'Integración de Calm Motion UIArc: perfiles de resorte estandarizados (Snap, Gentle, Lively, Ambient) con física interrumpible sin saltos visuales.',
      'Arquitectura de interacción multidispositivo: desacoplamiento de puntero fino (spotlight, magnetic buttons) en escritorio y optimización táctil pura (áreas >= 44px, bottom drawers) en móvil.',
      'Sustrato dual Obsidiana/Marfil con respiración editorial y soporte nativo de accesibilidad para prefers-reduced-motion.',
      'Instalación de skills frontend-design-engineering y nexora-visual-experience con auditoría forense completa.',
    ],
  },
  {
    version: 'v3.3.0',
    date: '31 de Octubre de 2026',
    type: 'Major Release',
    title: 'Web Craft Convergence: Sistema de Superficies OKLCH, Bento Grid Asimétrica y Accesibilidad WCAG 2.2 AA',
    summary:
      'Convergencia integral de ingeniería visual y experiencia de ecosistema aplicando las capacidades de professional-web-craft v1.0, brand-identity-engineering y forensic-software-audit en las 22 rutas.',
    highlights: [
      'Corrección estructural de tokens de superficie (surface.base #0B0D12, border.active #3A4258 y variables perceptuales OKLCH) eliminando fondos transparentes en las 11 rutas de la dimensión interna.',
      'Reingeniería de composición en Homepage: Bento Grid asimétrica de 12 columnas (7-col proyecto ancla + 5-col satélites) y erradicación total de antipatrones visuales.',
      'Ciclo de vida completo de claves API en Dashboard (/dashboard): creación en vivo, copiado rápido al portapapeles, revocación instantánea (DELETE /api/auth/api-keys) y barra de pestañas móvil.',
      'Evolución de páginas operativas: diseño split-screen en /forgot-password, buscador instantáneo y contadores en /faq, enrutamiento departamental en /contact y modo dual Obsidiana/Marfil con índice sticky en /privacy y /terms.',
      'Accesibilidad WCAG 2.2 AA: skip-link global (#main-content) en las 22 rutas, anillos :focus-visible, asociación explícita label[for] y conmutador Mostrar/Ocultar contraseña en /login y /register.',
    ],
  },
  {
    version: 'v3.2.0',
    date: '31 de Octubre de 2026',
    type: 'Major Release',
    title: 'Evolución del Ecosistema: Dimensión Interna, Autenticación PBKDF2 y Consola de Operaciones',
    summary:
      'Transición integral de NEXORA a un ecosistema empresarial operativo: autenticación segura con hashes con salt, panel de usuario (Dashboard), consola administrativa (/admin) con control de acceso por roles, gestión de API Keys y showcase interactivo de simuladores.',
    highlights: [
      'Dimensión interna completa: Rutas dedicadas de login, registro, recuperación de contraseña y gestión de cuenta con protección anti fuerza bruta.',
      'Dashboard autenticado de usuario: Inspección de artefactos autorizados, centro de descargas verificadas y generador de claves API con tokens de 256 bits.',
      'Consola maestra de administración (/admin): Telemetría en vivo del clúster, gestión de publicaciones de release, supervisión de usuarios y auditoría inmutable de eventos.',
      'Showcase interactivo (/showcase): Simulador 3D con manipulador dinámico de perspectiva e inclinación de Fanning Deck, visualizador FFT WASAPI y motor orbital RK4.',
      'Páginas empresariales unificadas: Canales directos de contacto (/contact), base de preguntas frecuentes (/faq), directivas de privacidad transparentes (/privacy) y términos (/terms).',
    ],
  },
  {
    version: 'v3.1.0',
    date: '31 de Octubre de 2026',
    type: 'Major Release',
    title: 'Revolución de Identidad: Signature Brand Intro, Matriz de Isotipos y Coreografía UIArc',
    summary:
      'Evolución integral de la identidad visual de NEXORA: entrada cinemática de marca (Brand Intro), tablero comparativo de 5 conceptos vectoriales, optimización de contraste multi-superficie y coreografía espacial UIArc.',
    highlights: [
      'Signature Brand Intro: Secuencia cinemática no bloqueante que ensambla el monolito N×A, inserta el prisma keystone y revela el wordmark monumental con control de sesión (sessionStorage).',
      'Reinvención del logotipo: Calibración geométrica sobre retícula 64×64 con animación en contrafase y versión óptica dedicada ≤22px.',
      'Coreografía espacial UIArc: Fanning Deck 3D de productos, indicadores morphing en Navbar y pila isométrica de notificaciones Toast.',
      'Integración del motor tipográfico Pretext en espacio de usuario con tiempo de cómputo de 2.3 µs y 0 reflujos del DOM.',
    ],
  },
  {
    version: 'v2.4.0',
    date: '31 de Octubre de 2026',
    type: 'Major Release',
    title: 'Reconstrucción Arquitectónica Integral, Identidad Monolítica y Motor de Puntero',
    summary:
      'Rediseño estructural completo de NEXORA bajo dirección de arte Architectural Monolith & Editorial Engineering (#08090B Obsidiana, #F4F3EF Alabastro, #C86D51 Cobre Internacional), motor físico de puntero y verificación local Web Crypto.',
    highlights: [
      'Identidad de marca reconstruida: Emblema Architectural Aperture con espacio negativo real y wordmark vectorial a medida probado en 4 sustratos y 7 escalas (16px a 512px).',
      'Motor de interacción avanzada: Cursor dual con física de resorte críticamente amortiguada, botones magnéticos, superficies Spotlight y lente de inspección Reveal Lens.',
      'Seguridad criptográfica: Generador de URLs firmadas GCS V4 (15 min), reglas Firestore/Storage Zero-Trust, validador PE/MZ en stream y calculador local SHA-256 mediante Web Crypto API.',
      'Paleta de Comandos global (Ctrl+K) indexando dinámicamente productos, experimentos, artículos técnicos y acciones.',
    ],
  },
  {
    version: 'v2.1.0',
    date: '28 de Octubre de 2026',
    type: 'Security & Infrastructure',
    title: 'Auditoría Técnica de Binarios y Reglas de Firestore',
    summary:
      'Auditoría física de archivos de desarrollo. Clasificación de ZenithPulse como Beta con descarga protegida y confirmación del archivo portable Cold-Gas Lab.',
    highlights: [
      'Clasificación honesta de ZenithPulse (Debug Build 522 KB) evitando distribución prematura no autorizada.',
      'Verificación de hash SHA-256 para el archivo ZIP de Cold-Gas Lab.',
      'Cierre hermético de reglas de almacenamiento en Firebase Storage y aislamiento de artefactos.',
    ],
  },
  {
    version: 'v1.4.0',
    date: '15 de Octubre de 2026',
    type: 'Engineering Update',
    title: 'Despliegue y Telemetría de Alvryx Works en Render Cloud',
    summary:
      'Puesta en marcha del microservicio de operaciones en la nube para monitoreo continuo de infraestructura.',
    highlights: [
      'Servicio productivo enlazado en srv-dbf5t5jrjlhs73fk1580 con respuesta promedio de 24ms.',
      'Endpoints automatizados de verificación de salud de la red.',
    ],
  },
];

export const DOCS_ARTICLES: DocArticle[] = [
  {
    slug: 'verificacion-sha256',
    category: 'Seguridad & Criptografía',
    title: 'Verificación de Integridad de Binarios con SHA-256',
    readingTime: '3 min',
    summary:
      'Cómo verificar la autenticidad e integridad de cualquier software descargado desde NEXORA utilizando PowerShell, Bash o herramientas nativas del sistema.',
    content: `
# Verificación de Integridad con SHA-256

En NEXORA, la seguridad de la cadena de suministro de software es un principio innegociable. Cada binario, instalador o paquete portable publicado en nuestro Centro de Descargas cuenta con una suma criptográfica SHA-256 certificada.

Antes de ejecutar cualquier archivo en tu sistema operativo, recomendamos verificar que el hash computado localmente coincida con el reportado oficialmente.

## 1. Verificación en Windows (PowerShell)

Abre una terminal de PowerShell y ejecuta:

\`\`\`powershell
Get-FileHash -Path ".\\ZenithPulse-v0.9.4-x64.zip" -Algorithm SHA256
\`\`\`

El resultado mostrará una cadena de 64 caracteres hexadecimales. Compara este valor con el valor publicado en la ficha técnica del producto.

## 2. Verificación en Linux y macOS

En terminales UNIX puedes utilizar el comando estándar \`sha256sum\` o \`shasum\`:

\`\`\`bash
sha256sum cold-gas-lab-v1.2.0.zip
\`\`\`

## 3. URLs Firmadas de Corta Duración

Las descargas generadas en NEXORA utilizan URLs firmadas Google Cloud Storage V4 con un tiempo de vida estricto de 15 minutos. Si el enlace expira, simplemente vuelve a pulsar el botón de descarga para emitir un nuevo ticket criptográfico válido.
    `,
  },
  {
    slug: 'arquitectura-zenithpulse',
    category: 'Productos',
    title: 'ZenithPulse: Arquitectura de Streaming y Audio Nativo',
    readingTime: '5 min',
    summary:
      'Detalles de ingeniería sobre el motor WASAPI, computación FFT paralela y el pipeline de renderizado WinUI 3 en .NET 8.',
    content: `
# Arquitectura Técnica de ZenithPulse

ZenithPulse fue concebido para resolver un problema crítico en la monitorización de audio para creadores y desarrolladores: la sobrecarga de CPU y el desfase de fotogramas introducido por software de procesamiento tradicional.

## Especificaciones de Ingeniería

- **Framework de Interfaz:** WinUI 3 acoplado a Windows App SDK.
- **Runtime:** .NET 8 Unpackaged con compilación Ahead-of-Time (AOT).
- **Consumo de Recursos:** Menor a 1.2% de CPU en procesadores modernos de 8 núcleos.
- **Captura:** Modo loopback exclusivo WASAPI con buffer circular de baja latencia.

\`\`\`
[ WASAPI Loopback Buffer ]
         │
         ▼
[ FFT Math Engine (2048 Bins) ] ── (Hanning / Blackman-Harris)
         │
         ▼
[ Composition DirectX Render Pipeline ]
         │
         ▼
[ WinUI 3 Glass HUD Overlay ]
\`\`\`

## Estado Actual de Distribución

El producto se encuentra en fase Beta interna. La descarga pública estará disponible una vez que la integración de empaquetado self-contained se complete satisfactoriamente en nuestro pipeline automatizado de compilación.
    `,
  },
  {
    slug: 'cold-gas-lab-guia',
    category: 'Productos',
    title: 'Cold-Gas Lab 3D: Guía de Uso y Simulación',
    readingTime: '4 min',
    summary:
      'Parámetros aerotermodinámicos, cálculo de empuje y navegación en el simulador WebGL.',
    content: `
# Cold-Gas Lab 3D: Simulación Aerotermodinámica

Cold-Gas Lab permite experimentar con la física de propulsión espacial no reactiva. Utiliza gas comprimido (usualmente Nitrógeno o Helio) liberado a través de una tobera De Laval para generar empuje milinewton sin combustión química.

## Ecuaciones de Empuje

El empuje generado en vacío se calcula mediante la relación:

$$F = \\dot{m} V_e + (P_e - P_0) A_e$$

Donde:
- $\\dot{m}$ es el flujo másico de gas ($kg/s$).
- $V_e$ es la velocidad de escape en la sección de salida de la tobera.
- $P_e$ es la presión del gas en la tobera.
- $P_0$ es la presión ambiente (cero en el vacío orbital).
- $A_e$ es el área de la tobera de escape.

## Ejecución Local

1. Descarga el paquete ZIP desde el Centro de Descargas.
2. Descomprime el archivo en tu carpeta de trabajo.
3. Abre directamente \`dist/index.html\` en cualquier navegador moderno con soporte WebGL, o ejecuta \`npm install && npm run dev\` para modificar el código fuente.
    `,
  },
  {
    slug: 'alvryx-creador',
    category: 'Primeros Pasos',
    title: 'NEXORA & Alvryx: Manifiesto y Filosofía de Desarrollo',
    readingTime: '3 min',
    summary:
      'Por qué creamos NEXORA, la relación con la identidad Alvryx y nuestros estándares de ingeniería independiente.',
    content: `
# Manifiesto del Ecosistema Digital

NEXORA es la infraestructura digital centralizada donde convergen las herramientas, investigaciones y productos desarrollados por **Alvryx**.

## Principios Fundacionales

1. **Ingeniería sin Fricción:** Software ligero, enfocado, que respeta los recursos del dispositivo y la privacidad del usuario.
2. **Honestidad Técnica:** Sin métricas infladas, sin contadores falsos de descargas, sin promesas vacías. Si un software está en desarrollo o en fase beta, se declara con total transparencia.
3. **Seguridad Verificable:** Cada binario es auditable, con sumas de verificación criptográfica inmutables y canales de distribución protegidos.
4. **Diseño Sobrio y Duradero:** Tipografías legibles, paleta oscura de contraste equilibrado e interacciones discretas inspiradas en los estándares más rigurosos del desarrollo de software.
    `,
  },
];
