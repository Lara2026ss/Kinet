import type { DivisionIconName } from '@/components/brand/AlvryxDivisionIcons';

export interface CorporateDivision {
  id: string;
  index: string;
  name: string;
  shortName: string;
  role: string;
  status: 'Activa' | 'En desarrollo' | 'Expansión futura' | 'Experimental';
  href: string;
  icon: DivisionIconName;
  summary: string;
  focusAreas: string[];
  honestNote: string;
}

export const CORPORATE_DIVISIONS: CorporateDivision[] = [
  {
    id: 'zalvryx-host',
    index: 'DIV—01',
    name: 'Zalvryx Host',
    shortName: 'Infraestructura',
    role: 'Infraestructura, hosting y herramientas tecnológicas',
    status: 'Activa',
    href: '/infrastructure',
    icon: 'host',
    summary:
      'División enfocada en infraestructura técnica, herramientas de operación, automatización de entornos y soporte base para el ecosistema ALVRYX.',
    focusAreas: [
      'Arquitectura de servicios y despliegue técnico',
      'Herramientas de automatización y control de entorno',
      'Bases operativas para productos propios de ALVRYX',
    ],
    honestNote:
      'La presentación pública describe el alcance real del proyecto sin atribuir planes comerciales, SLAs garantizados ni infraestructura de terceros no verificada.',
  },
  {
    id: 'alvryx-co-web',
    index: 'DIV—02',
    name: 'Alvryx Co. Web',
    shortName: 'Experiencias Digitales',
    role: 'Diseño, desarrollo web, interfaces y experiencias digitales',
    status: 'Activa',
    href: '/web',
    icon: 'web',
    summary:
      'División dedicada a arquitectura web moderna, sistemas de diseño, interfaces interactivas, accesibilidad y rendimiento multiplataforma.',
    focusAreas: [
      'Diseño de interfaces y sistemas de componentes en Figma',
      'Desarrollo web moderno con Next.js, React y CSS de precisión',
      'Experiencias responsivas adaptadas a escritorio, iPhone, Android y tablet',
    ],
    honestNote:
      'Alvryx Co. Web es una división especializada dentro de ALVRYX, no la totalidad de la empresa.',
  },
  {
    id: 'alvryx-deepcore',
    index: 'DIV—03',
    name: 'Alvryx DeepCore',
    shortName: 'IA e Investigación',
    role: 'Investigación y desarrollo de inteligencia artificial',
    status: 'En desarrollo',
    href: '/research',
    icon: 'deepcore',
    summary:
      'Núcleo de investigación y desarrollo en inteligencia artificial aplicada de ALVRYX. Prepara las bases de la próxima inteligencia artificial gratuita de la compañía.',
    focusAreas: [
      'Investigación aplicada en sistemas de inteligencia artificial',
      'Arquitectura conceptual para la futura IA gratuita de ALVRYX',
      'Protocolos de interacción humano-sistema y herramientas para desarrolladores',
    ],
    honestNote:
      'La próxima inteligencia artificial gratuita de ALVRYX se encuentra en etapa de desarrollo y planeación. No se publican especificaciones, benchmarks ni fechas de lanzamiento inexistentes.',
  },
  {
    id: 'alvryx-x',
    index: 'DIV—04',
    name: 'Alvryx X',
    shortName: 'Expansión Futura',
    role: 'Futura expansión del ecosistema tecnológico',
    status: 'Expansión futura',
    href: '/ecosystem#alvryx-x',
    icon: 'x',
    summary:
      'Espacio estratégico reservado para futuras líneas tecnológicas, alianzas y nuevas unidades del ecosistema ALVRYX conforme maduren.',
    focusAreas: [
      'Exploración de nuevas categorías tecnológicas',
      'Integración de futuras divisiones bajo un mismo lenguaje visual y técnico',
      'Escalabilidad arquitectónica a largo plazo',
    ],
    honestNote:
      'Alvryx X representa la hoja de ruta de expansión del ecosistema; sus iniciativas futuras se anunciarán únicamente cuando cuenten con desarrollo verificable.',
  },
  {
    id: 'products-solutions',
    index: 'DIV—05',
    name: 'Products & Solutions',
    shortName: 'Productos Propios',
    role: 'Catálogo de productos y soluciones con identidad propia',
    status: 'Activa',
    href: '/products',
    icon: 'products',
    summary:
      'Software, simuladores y herramientas propias que viven bajo el paraguas corporativo de ALVRYX manteniendo identidad y documentación independiente.',
    focusAreas: [
      'Cold-Gas Lab 3D (paquete web descargable verificado con SHA-256)',
      'Pretext Editorial Engine (experimento interactivo integrado en el sitio)',
      'Fichas transparentes del estado real de cada proyecto',
    ],
    honestNote:
      'Cada producto indica explícitamente si cuenta con paquete verificable, si es experimental o si su distribución permanece pendiente de confirmación.',
  },
  {
    id: 'innovation',
    index: 'DIV—06',
    name: 'Innovation',
    shortName: 'Laboratorio',
    role: 'Investigación experimental, prototipos y proyectos futuros',
    status: 'Experimental',
    href: '/innovation',
    icon: 'innovation',
    summary:
      'Entorno de prototipado donde se ponen a prueba ideas de geometría computacional, movimiento interactivo, composición tipográfica y visualización 3D.',
    focusAreas: [
      'Separación clara entre prototipos experimentales y productos oficiales',
      'Experimentos documentados con método, limitaciones y resultados observables',
      'Pruebas de renderizado 3D, WebGL y Canvas 2D',
    ],
    honestNote:
      'Los experimentos de Innovation son trabajo en curso y no se presentan como productos finales listos para producción.',
  },
];

export const COMPANY_PRINCIPLES = [
  {
    index: '01',
    title: 'Ingeniería verificable antes que promesa',
    body: 'Cada división, producto y documento distingue explícitamente entre lo que ya existe y funciona hoy y lo que está en desarrollo o exploración.',
  },
  {
    index: '02',
    title: 'Ecosistema híbrido preparado para crecer',
    body: 'ALVRYX articula divisiones internas y productos con identidad propia sobre una arquitectura común, modular y consistente.',
  },
  {
    index: '03',
    title: 'Diseño con intención y cero relleno',
    body: 'Preferimos claridad tipográfica, jerarquía arquitectónica, contraste legible y movimiento deliberado sobre decoración superflua.',
  },
  {
    index: '04',
    title: 'Experiencia real en cada dispositivo',
    body: 'Construimos para escritorio, iPhone, Android y tablet respetando áreas seguras, navegación táctil, teclado y preferencia de movimiento reducido.',
  },
];
