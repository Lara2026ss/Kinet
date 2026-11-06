import { writeFileSync } from 'node:fs';

/**
 * RECONSTRUCCIÓN VECTORIAL GEOMÉTRICA DE ALTA FIDELIDAD:
 * VARIANTE 2 — APERTURA PRISMÁTICA (LOGO ORIGINAL DE NEXORA Y ALVRYX)
 *
 * Anatomía:
 * 1. Estructura N arquitectónica con fustes facetados y chaflanes terminales a 45°.
 * 2. Diagonal de la N interrumpida en el vano central.
 * 3. Prisma triangular tridimensional de cobre (A) suspendido en la apertura.
 */
export function getPrismaticExactSvg({
  mode = 'standalone',
  colorScheme = 'original', // 'original' (fondo crema), 'dark' (obsidiana), 'light' (marfil), 'mono'
  size = 500
} = {}) {
  const isDark = colorScheme === 'dark';
  const isMono = colorScheme === 'mono';

  // N: Frente y biseles
  let nFront = '#121419';
  let nBevel = '#272B34';
  let bg = '#F4F1EA';

  if (isDark) {
    nFront = '#F4F1EA';
    nBevel = '#C9C4B7';
    bg = '#08080B';
  } else if (isMono) {
    nFront = 'currentColor';
    nBevel = 'currentColor';
    bg = 'transparent';
  }

  // Cobre 3D (Luz cenital / izquierda)
  let aL1 = isMono ? 'currentColor' : '#E0836C'; // Luz exterior
  let aL2 = isMono ? 'currentColor' : '#C86B52'; // Luz interior / frontal
  let aS1 = isMono ? 'currentColor' : '#9B4632'; // Sombra exterior
  let aS2 = isMono ? 'currentColor' : '#772F1F'; // Sombra interior / base profunda

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" fill="none" role="img" aria-label="NEXORA — Apertura Prismática">
  ${mode === 'standalone' ? `<rect width="100" height="100" fill="${bg}"/>` : ''}

  <!-- ==================== LETRA N FACETADA ==================== -->

  <!-- 1. FUSTE IZQUIERDO -->
  <!-- Superficie frontal -->
  <path fill="${nFront}" d="
    M 18 14
    L 32 14
    L 32 86
    L 18 86
    L 14 82
    L 14 18
    Z
  "/>
  <!-- Bisel lateral longitudinal (relieve de viga chanfleada) -->
  <polygon points="14,18 18,14 18,86 14,82" fill="${nBevel}"/>

  <!-- 2. DIAGONAL SUPERIOR IZQUIERDA -->
  <!-- Nace de la cima del pilar izquierdo y baja a 45° -->
  <path fill="${nFront}" d="
    M 32 14
    L 46 14
    L 47 28
    L 35 48
    L 32 42
    Z
  "/>
  <!-- Bisel de la arista superior de la diagonal -->
  <polygon points="32,14 34,16 32,42" fill="${nBevel}"/>

  <!-- 3. DIAGONAL INFERIOR DERECHA -->
  <!-- Continúa por detrás de la base del prisma de cobre hasta el pie derecho -->
  <path fill="${nFront}" d="
    M 48 64
    L 61 77
    L 68 86
    L 54 86
    L 41 73
    Z
  "/>
  <!-- Bisel de la diagonal inferior -->
  <polygon points="61,77 68,86 64,86 48,64" fill="${nBevel}"/>

  <!-- 4. FUSTE DERECHO -->
  <!-- Superficie frontal -->
  <path fill="${nFront}" d="
    M 68 14
    L 82 14
    L 86 18
    L 86 82
    L 82 86
    L 68 86
    Z
  "/>
  <!-- Bisel lateral longitudinal derecho -->
  <polygon points="82,14 86,18 86,82 82,86" fill="${nBevel}"/>

  <!-- ==================== A PRISMÁTICA (COBRE 3D) ==================== -->
  <!-- Geometría del prisma triangular:
       Vértice exterior superior: (50, 26)
       Vértice exterior inferior izquierdo: (31, 59)
       Vértice exterior inferior derecho: (69, 59)
       Vértice interior superior: (50, 40)
       Vértice interior inferior izquierdo: (41, 53)
       Vértice interior inferior derecho: (59, 53)
  -->

  <!-- BRAZO IZQUIERDO: -->
  <!-- Faceta exterior izquierda (Luz alta) -->
  <polygon points="50,26 31,59 36,59 51,33" fill="${aL1}"/>
  <!-- Faceta interior izquierda (Luz media) -->
  <polygon points="51,33 36,59 41,53 50,40" fill="${aL2}"/>

  <!-- BASE DEL PRISMA: -->
  <!-- Faceta frontal superior de la base -->
  <polygon points="36,59 64,59 59,53 41,53" fill="${aL2}"/>
  <!-- Faceta inferior chanfleada de la base (Sombra profunda) -->
  <polygon points="31,59 36,59 64,59 69,59 65,62 35,62" fill="${aS2}"/>

  <!-- BRAZO DERECHO: -->
  <!-- Faceta exterior derecha (Sombra) -->
  <polygon points="50,26 51,33 64,59 69,59" fill="${aS1}"/>
  <!-- Faceta interior derecha (Sombra profunda) -->
  <polygon points="51,33 50,40 59,53 64,59" fill="${aS2}"/>

</svg>`;
}

const finalMasterSvg = getPrismaticExactSvg({ mode: 'standalone', colorScheme: 'original', size: 500 });
writeFileSync('C:/Users/mauri/.gemini/antigravity/scratch/nexora/scripts/test_prismatic.svg', finalMasterSvg);
console.log('Saved calibrated exact test_prismatic.svg');
