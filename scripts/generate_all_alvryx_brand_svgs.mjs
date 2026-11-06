import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const BRAND_DIR = resolve('C:/Users/mauri/.gemini/antigravity/scratch/nexora/public/brand');
mkdirSync(BRAND_DIR, { recursive: true });

/**
 * GENERADOR OFICIAL DE ACTIVOS VECTORIALES ALVRYX
 * Basado fielmente en la especificación visual canónica (media_1793677106470_3b8edbb9.jpg):
 *
 * 1. Isotipo:
 *    - A angular y arquitectónica con fustes diagonales de precisión.
 *    - Pliegue superior facetado en azul eléctrico vibrante.
 *    - Fuste izquierdo con bisel diagonal en claroscuro.
 *    - Trazo curvo dinámico (swoosh) aerodinámico que atraviesa el vano interior
 *      y se proyecta afilado hacia el cuadrante superior derecho.
 * 2. Wordmark:
 *    - 'Λlvryx' con A geométrica en caret estilizado, proporciones equilibradas y kerning óptico.
 */

// 1. Isotipo SVG puro (viewBox 0 0 100 100)
function getIsotypeSvg({
  mode = 'gradient', // 'gradient' | 'white' | 'dark' | 'circle-icon'
  size = 100,
  isFavicon = false,
} = {}) {
  const isWhite = mode === 'white';
  const isDark = mode === 'dark';
  const isCircle = mode === 'circle-icon';

  const bgCircle = isCircle
    ? `<circle cx="50" cy="50" r="48" fill="#050B17" /><circle cx="50" cy="50" r="47" stroke="#1D4ED8" stroke-width="1.5" fill="none" />`
    : '';

  // En favicons pequeños (16, 24px) ensanchamos ligeramente los fustes para legibilidad máxima
  const scale = isCircle ? 0.72 : isFavicon ? 0.94 : 1;
  const transX = isCircle ? 14 : isFavicon ? 3 : 0;
  const transY = isCircle ? 16 : isFavicon ? 3 : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" fill="none">
  <defs>
    <!-- Fuste Izquierdo Inferior (Azul marino profundo a cobalto) -->
    <linearGradient id="alvLeftBase" x1="10%" y1="90%" x2="50%" y2="20%">
      <stop offset="0%" stop-color="#051433" />
      <stop offset="40%" stop-color="#082A6B" />
      <stop offset="100%" stop-color="#0055D4" />
    </linearGradient>

    <!-- Fuste Izquierdo Superior (Azul eléctrico a cyan) -->
    <linearGradient id="alvLeftTop" x1="20%" y1="60%" x2="60%" y2="10%">
      <stop offset="0%" stop-color="#005FD8" />
      <stop offset="60%" stop-color="#0084FF" />
      <stop offset="100%" stop-color="#00A8FF" />
    </linearGradient>

    <!-- Pliegue Superior (Ribbon fold en azul eléctrico) -->
    <linearGradient id="alvApex" x1="25%" y1="15%" x2="75%" y2="35%">
      <stop offset="0%" stop-color="#0066FF" />
      <stop offset="50%" stop-color="#00A3FF" />
      <stop offset="100%" stop-color="#0052CC" />
    </linearGradient>

    <!-- Fuste Derecho Superior e Inferior -->
    <linearGradient id="alvRightGrad" x1="55%" y1="30%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#005FD8" />
      <stop offset="45%" stop-color="#083075" />
      <stop offset="100%" stop-color="#04122C" />
    </linearGradient>

    <!-- Trazo Curvo Dinámico (Swoosh aerodinámico) -->
    <linearGradient id="alvSwooshGrad" x1="15%" y1="80%" x2="98%" y2="25%">
      <stop offset="0%" stop-color="#072B6B" />
      <stop offset="25%" stop-color="#005FD8" />
      <stop offset="65%" stop-color="#00A8FF" />
      <stop offset="100%" stop-color="#38BDF8" />
    </linearGradient>
  </defs>

  ${bgCircle}

  <g transform="translate(${transX}, ${transY}) scale(${scale})">
    ${
      isWhite || isCircle
        ? `
      <!-- Versión Monocromática Blanca (Referencia del círculo) -->
      <path d="M 12 84 L 28 84 L 52 24 L 38 24 Z" fill="#FFFFFF" />
      <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="#FFFFFF" />
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#FFFFFF" />
      <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="#FFFFFF" />
      <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="#FFFFFF" />
    `
        : isDark
        ? `
      <!-- Versión Monocromática Oscura -->
      <path d="M 12 84 L 28 84 L 52 24 L 38 24 Z" fill="#080E1A" />
      <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="#080E1A" />
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#080E1A" />
      <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="#080E1A" />
      <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="#080E1A" />
    `
        : `
      <!-- 1. Pata Izquierda: Faceta Base Oscura -->
      <path d="M 12 84 L 28 84 L 42 48 L 26 48 Z" fill="url(#alvLeftBase)" />

      <!-- 2. Pata Izquierda: Faceta Superior Luminosa -->
      <path d="M 26 48 L 42 48 L 52 24 L 38 24 Z" fill="url(#alvLeftTop)" />

      <!-- 3. Pliegue / Apex Superior Ribbon -->
      <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="url(#alvApex)" />

      <!-- 4. Pata Derecha Superior -->
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="url(#alvApex)" />

      <!-- 5. Pata Derecha Inferior (Ancla) -->
      <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="url(#alvRightGrad)" />

      <!-- 6. Trazo Curvo Dinámico (Swoosh aerodinámico supersónico) -->
      <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="url(#alvSwooshGrad)" />
    `
    }
  </g>
</svg>`;
}

// 2. Wordmark SVG puro (viewBox 0 0 210 50)
function getWordmarkSvg({ color = '#080E1A', height = 40 } = {}) {
  const width = Math.round(height * 4.2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 50" width="${width}" height="${height}" fill="none">
  <g transform="translate(4, 40)">
    <!-- Letra Λ estilizada (Caret geométrico) -->
    <path d="M 0 0 L 11.5 -38 L 22.5 -38 L 34 0 L 23.5 0 L 17 -24 L 10.5 0 Z" fill="${color}" />

    <!-- Letra l -->
    <path d="M 41 -40 L 50.5 -40 L 50.5 0 L 41 0 Z" fill="${color}" />

    <!-- Letra v -->
    <path d="M 56 -28 L 65.5 -28 L 73.5 -3 L 81.5 -28 L 91 -28 L 78.5 0 L 68.5 0 Z" fill="${color}" />

    <!-- Letra r -->
    <path d="M 97 -28 L 106.5 -28 L 106.5 -21.5 C 109.5 -26 114.5 -28.5 120 -28.5 C 122 -28.5 124 -28 126 -27 L 123 -18 C 121 -19 118.5 -19.5 116.5 -19.5 C 111 -19.5 106.5 -16 106.5 -9.5 L 106.5 0 L 97 0 Z" fill="${color}" />

    <!-- Letra y con terminación curva distintiva -->
    <path d="M 128 -28 L 138.5 -28 L 146.5 -4.5 L 154.5 -28 L 164.5 -28 L 153 2.5 C 150 9.5 144.5 13.5 137 13.5 C 133.5 13.5 129.5 12.5 127 11.5 L 129.5 3 C 131.5 4 134 4.5 136 4.5 C 140.5 4.5 143.5 2 145 -2.5 L 146.5 -5 Z" fill="${color}" />

    <!-- Letra x -->
    <path d="M 167 -28 L 177.5 -28 L 186.5 -14.5 L 195.5 -28 L 206 -28 L 193 -13.5 L 207 0 L 196 0 L 186.5 -12.5 L 177 0 L 166.5 0 L 180 -13.5 Z" fill="${color}" />
  </g>
</svg>`;
}

// 3. Logotipo Horizontal Completo (viewBox 0 0 320 80)
function getHorizontalLockupSvg({ mode = 'dark', height = 40 } = {}) {
  const isDark = mode === 'dark';
  const width = Math.round(height * 4);
  const textColor = isDark ? '#F8FAFC' : '#080E1A';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="${width}" height="${height}" fill="none">
  <defs>
    <linearGradient id="hzLeftBase" x1="10%" y1="90%" x2="50%" y2="20%">
      <stop offset="0%" stop-color="#051433" />
      <stop offset="40%" stop-color="#082A6B" />
      <stop offset="100%" stop-color="#0055D4" />
    </linearGradient>
    <linearGradient id="hzLeftTop" x1="20%" y1="60%" x2="60%" y2="10%">
      <stop offset="0%" stop-color="#005FD8" />
      <stop offset="60%" stop-color="#0084FF" />
      <stop offset="100%" stop-color="#00A8FF" />
    </linearGradient>
    <linearGradient id="hzApex" x1="25%" y1="15%" x2="75%" y2="35%">
      <stop offset="0%" stop-color="#0066FF" />
      <stop offset="50%" stop-color="#00A3FF" />
      <stop offset="100%" stop-color="#0052CC" />
    </linearGradient>
    <linearGradient id="hzRightGrad" x1="55%" y1="30%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#005FD8" />
      <stop offset="45%" stop-color="#083075" />
      <stop offset="100%" stop-color="#04122C" />
    </linearGradient>
    <linearGradient id="hzSwooshGrad" x1="15%" y1="80%" x2="98%" y2="25%">
      <stop offset="0%" stop-color="#072B6B" />
      <stop offset="25%" stop-color="#005FD8" />
      <stop offset="65%" stop-color="#00A8FF" />
      <stop offset="100%" stop-color="#38BDF8" />
    </linearGradient>
  </defs>

  <!-- Isotipo Escala 0.7 -->
  <g transform="translate(6, 6) scale(0.68)">
    <path d="M 12 84 L 28 84 L 42 48 L 26 48 Z" fill="url(#hzLeftBase)" />
    <path d="M 26 48 L 42 48 L 52 24 L 38 24 Z" fill="url(#hzLeftTop)" />
    <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="url(#hzApex)" />
    <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="url(#hzApex)" />
    <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="url(#hzRightGrad)" />
    <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="url(#hzSwooshGrad)" />
  </g>

  <!-- Wordmark Alvryx -->
  <g transform="translate(86, 52) scale(0.96)">
    <path d="M 0 0 L 11.5 -38 L 22.5 -38 L 34 0 L 23.5 0 L 17 -24 L 10.5 0 Z" fill="${textColor}" />
    <path d="M 41 -40 L 50.5 -40 L 50.5 0 L 41 0 Z" fill="${textColor}" />
    <path d="M 56 -28 L 65.5 -28 L 73.5 -3 L 81.5 -28 L 91 -28 L 78.5 0 L 68.5 0 Z" fill="${textColor}" />
    <path d="M 97 -28 L 106.5 -28 L 106.5 -21.5 C 109.5 -26 114.5 -28.5 120 -28.5 C 122 -28.5 124 -28 126 -27 L 123 -18 C 121 -19 118.5 -19.5 116.5 -19.5 C 111 -19.5 106.5 -16 106.5 -9.5 L 106.5 0 L 97 0 Z" fill="${textColor}" />
    <path d="M 128 -28 L 138.5 -28 L 146.5 -4.5 L 154.5 -28 L 164.5 -28 L 153 2.5 C 150 9.5 144.5 13.5 137 13.5 C 133.5 13.5 129.5 12.5 127 11.5 L 129.5 3 C 131.5 4 134 4.5 136 4.5 C 140.5 4.5 143.5 2 145 -2.5 L 146.5 -5 Z" fill="${textColor}" />
    <path d="M 167 -28 L 177.5 -28 L 186.5 -14.5 L 195.5 -28 L 206 -28 L 193 -13.5 L 207 0 L 196 0 L 186.5 -12.5 L 177 0 L 166.5 0 L 180 -13.5 Z" fill="${textColor}" />
  </g>
</svg>`;
}

// 4. App Icon 512×512 (Círculo azul marino con isotipo blanco canónico como en la referencia)
function getAppIcon512Svg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none">
  <rect width="512" height="512" rx="112" fill="#050B17" />
  <circle cx="256" cy="256" r="210" fill="#0A1628" stroke="#1D4ED8" stroke-width="6" />

  <g transform="translate(100, 100) scale(3.12)">
    <path d="M 12 84 L 28 84 L 52 24 L 38 24 Z" fill="#FFFFFF" />
    <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="#FFFFFF" />
    <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#FFFFFF" />
    <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="#FFFFFF" />
    <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="#FFFFFF" />
  </g>
</svg>`;
}

// Generar todos los archivos:
const assets = [
  // Isotipo
  { path: `${BRAND_DIR}/alvryx-symbol.svg`, content: getIsotypeSvg({ mode: 'gradient', size: 100 }) },
  { path: `${BRAND_DIR}/alvryx-isotipo-master.svg`, content: getIsotypeSvg({ mode: 'gradient', size: 64 }) },
  { path: `${BRAND_DIR}/alvryx-monochrome-negative.svg`, content: getIsotypeSvg({ mode: 'white', size: 100 }) },
  { path: `${BRAND_DIR}/alvryx-monochrome-positive.svg`, content: getIsotypeSvg({ mode: 'dark', size: 100 }) },
  { path: `${BRAND_DIR}/alvryx-circle-symbol.svg`, content: getIsotypeSvg({ mode: 'circle-icon', size: 100 }) },

  // Lockup horizontal y wordmark
  { path: `${BRAND_DIR}/alvryx-logo-horizontal.svg`, content: getHorizontalLockupSvg({ mode: 'dark', height: 40 }) },
  { path: `${BRAND_DIR}/alvryx-logo-horizontal-light.svg`, content: getHorizontalLockupSvg({ mode: 'light', height: 40 }) },
  { path: `${BRAND_DIR}/alvryx-wordmark.svg`, content: getWordmarkSvg({ color: '#F8FAFC', height: 32 }) },
  { path: `${BRAND_DIR}/alvryx-wordmark-dark.svg`, content: getWordmarkSvg({ color: '#080E1A', height: 32 }) },

  // Favicons y App Icon
  { path: `${BRAND_DIR}/alvryx-favicon-32.svg`, content: getIsotypeSvg({ mode: 'gradient', size: 32, isFavicon: true }) },
  { path: `${BRAND_DIR}/alvryx-favicon-24.svg`, content: getIsotypeSvg({ mode: 'gradient', size: 24, isFavicon: true }) },
  { path: `${BRAND_DIR}/alvryx-favicon-16.svg`, content: getIsotypeSvg({ mode: 'gradient', size: 16, isFavicon: true }) },
  { path: `${BRAND_DIR}/alvryx-app-icon-512.svg`, content: getAppIcon512Svg() },
];

for (const a of assets) {
  writeFileSync(a.path, a.content, 'utf-8');
  console.log(`Generated: ${a.path}`);
}

console.log('=== TODOS LOS ACTIVOS VECTORIALES DE ALVRYX GENERADOS CON ÉXITO ===');
