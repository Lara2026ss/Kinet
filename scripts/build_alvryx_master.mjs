import { writeFileSync } from 'node:fs';

/**
 * RECONSTRUCCIÓN VECTORIAL CALIBRADA DEL LOGOTIPO OFICIAL DE ALVRYX
 * Basada en la referencia canónica: media_1793677106470_3b8edbb9.jpg
 *
 * Estructura de la A (Isotipo):
 * - Altura base: 14 a 86 (H = 72)
 * - Línea de base inferior: Y = 86
 * - Cima / Apex horizontal: Y = 14
 * - Fuste izquierdo:
 *   Zapata inferior izquierda: (12, 86) a (28, 86)
 *   Llega a la cima en (46, 14) a (54, 14)
 * - Fuste derecho:
 *   Cima a (54, 14), desciende hacia la zapata inferior derecha: (72, 86) a (88, 86)
 * - Pliegue arquitectónico superior en azul eléctrico
 * - Trazo curvo dinámico (Swoosh aerodinámico) que atraviesa la apertura y vuela afilado hacia la derecha
 */

export function getAlvryxMasterSvg({
  mode = 'standalone', // 'standalone' | 'symbol' | 'lockup-horizontal' | 'app-icon'
  colorScheme = 'original', // 'original' (fondo blanco/claro) | 'dark' (fondo obsidiana) | 'white' (monocromo blanco) | 'mono-dark'
  width = 600,
  height = 400,
} = {}) {
  const isDark = colorScheme === 'dark';
  const isWhite = colorScheme === 'white';
  const isMonoDark = colorScheme === 'mono-dark';

  // Fondos
  const bg = mode === 'standalone' ? (isDark ? '#070B14' : '#FFFFFF') : 'transparent';

  // Color del texto Wordmark
  const textColor = isDark || isWhite ? '#F8FAFC' : '#0B132B';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mode === 'lockup-horizontal' ? '0 0 420 120' : mode === 'symbol' ? '0 0 100 100' : '0 0 600 400'}" width="${width}" height="${height}" fill="none">
  <defs>
    <!-- Gradiente Fuste Izquierdo (Azul marino profundo a azul eléctrico) -->
    <linearGradient id="alvLeft" x1="10%" y1="90%" x2="50%" y2="15%">
      <stop offset="0%" stop-color="#051937" />
      <stop offset="35%" stop-color="#083884" />
      <stop offset="75%" stop-color="#005FD8" />
      <stop offset="100%" stop-color="#007BFF" />
    </linearGradient>

    <!-- Gradiente Pliegue Superior (Azul eléctrico vibrante a cian) -->
    <linearGradient id="alvApex" x1="30%" y1="10%" x2="70%" y2="35%">
      <stop offset="0%" stop-color="#0066FF" />
      <stop offset="50%" stop-color="#00A8FF" />
      <stop offset="100%" stop-color="#0055D4" />
    </linearGradient>

    <!-- Gradiente Fuste Derecho (Azul real a azul marino) -->
    <linearGradient id="alvRight" x1="55%" y1="30%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#0060DF" />
      <stop offset="50%" stop-color="#0B2B68" />
      <stop offset="100%" stop-color="#051433" />
    </linearGradient>

    <!-- Gradiente Trazo Curvo Dinámico (Swoosh aerodinámico) -->
    <linearGradient id="alvSwoosh" x1="20%" y1="75%" x2="98%" y2="25%">
      <stop offset="0%" stop-color="#093581" />
      <stop offset="30%" stop-color="#0066FF" />
      <stop offset="70%" stop-color="#00B4D8" />
      <stop offset="100%" stop-color="#38BDF8" />
    </linearGradient>
  </defs>

  ${bg !== 'transparent' ? `<rect width="100%" height="100%" fill="${bg}" />` : ''}

  <!-- ==================== GRUPO ISOTIPO ALVRYX ==================== -->
  <g id="alvryx-isotype" transform="${
    mode === 'lockup-horizontal'
      ? 'translate(20, 16) scale(0.88)'
      : mode === 'symbol'
      ? 'translate(0, 0)'
      : 'translate(180, 40) scale(2.4)'
  }">
    ${
      isWhite
        ? `
      <!-- Versión Monocromática Blanca -->
      <!-- Pata Izquierda -->
      <path d="M 14 86 L 30 86 L 52 24 L 38 24 Z" fill="#FFFFFF" />
      <!-- Pliegue Superior -->
      <path d="M 38 24 L 52 24 L 56 14 L 44 14 Z" fill="#FFFFFF" />
      <!-- Pata Derecha Superior -->
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#FFFFFF" />
      <!-- Pata Derecha Inferior -->
      <path d="M 64 61 L 73 86 L 88 86 L 77 56 C 72 58 68 60 64 61 Z" fill="#FFFFFF" />
      <!-- Trazo Curvo Swoosh -->
      <path d="M 23 79 C 34 68 49 52 66 44 C 77 39 88 37 99 37 C 84 41 70 48 57 58 C 45 68 33 77 23 79 Z" fill="#FFFFFF" />
    `
        : isMonoDark
        ? `
      <!-- Versión Monocromática Oscura -->
      <path d="M 14 86 L 30 86 L 52 24 L 38 24 Z" fill="#0B132B" />
      <path d="M 38 24 L 52 24 L 56 14 L 44 14 Z" fill="#0B132B" />
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#0B132B" />
      <path d="M 64 61 L 73 86 L 88 86 L 77 56 C 72 58 68 60 64 61 Z" fill="#0B132B" />
      <path d="M 23 79 C 34 68 49 52 66 44 C 77 39 88 37 99 37 C 84 41 70 48 57 58 C 45 68 33 77 23 79 Z" fill="#0B132B" />
    `
        : `
      <!-- 1. PATA IZQUIERDA (Fuste principal facetado) -->
      <path d="M 14 86 L 30 86 L 52 24 L 38 24 Z" fill="url(#alvLeft)" />

      <!-- 2. PLIEGUE SUPERIOR EN RELIEVE (Ribbon fold en azul eléctrico brillante) -->
      <path d="M 38 24 L 52 24 L 56 14 L 44 14 Z" fill="url(#alvApex)" />

      <!-- 3. PATA DERECHA SUPERIOR (Segmento antes del corte dinámico) -->
      <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="url(#alvApex)" />

      <!-- 4. PATA DERECHA INFERIOR (Segmento base bajo el paso de la curva) -->
      <path d="M 64 61 L 73 86 L 88 86 L 77 56 C 72 58 68 60 64 61 Z" fill="url(#alvRight)" />

      <!-- 5. TRAZO CURVO DINÁMICO (Swoosh aerodinámico supersónico) -->
      <path d="M 23 79 C 34 68 49 52 66 44 C 77 39 88 37 99 37 C 84 41 70 48 57 58 C 45 68 33 77 23 79 Z" fill="url(#alvSwoosh)" />
    `
    }
  </g>

  <!-- ==================== WORDMARK ALVRYX ==================== -->
  ${
    mode === 'lockup-horizontal'
      ? `
    <g id="alvryx-wordmark" transform="translate(130, 78)">
      <!-- Letra Λ estilizada (Caret / Chevron sin barra horizontal) -->
      <path d="M 0 0 L 11 -38 L 22 -38 L 33 0 L 23 0 L 16.5 -25 L 10 0 Z" fill="${textColor}" />

      <!-- Letra l -->
      <path d="M 40 -40 L 49 -40 L 49 0 L 40 0 Z" fill="${textColor}" />

      <!-- Letra v -->
      <path d="M 54 -28 L 63 -28 L 71 -4 L 79 -28 L 88 -28 L 76 0 L 66 0 Z" fill="${textColor}" />

      <!-- Letra r -->
      <path d="M 94 -28 L 103 -28 L 103 -22 C 106 -26 111 -28.5 116 -28.5 C 118 -28.5 120 -28 122 -27 L 119 -18 C 117 -19 114 -19.5 112 -19.5 C 107 -19.5 103 -16 103 -10 L 103 0 L 94 0 Z" fill="${textColor}" />

      <!-- Letra y (con terminación curva distintiva hacia la izquierda) -->
      <path d="M 124 -28 L 134 -28 L 142 -5 L 150 -28 L 159 -28 L 148 2 C 145 9 140 13 133 13 C 130 13 126 12 124 11 L 126 3 C 128 4 130 4.5 132 4.5 C 136 4.5 139 2.5 140 -2 L 141 -4 Z" fill="${textColor}" />

      <!-- Letra x -->
      <path d="M 162 -28 L 172 -28 L 181 -15 L 189 -28 L 199 -28 L 187 -13.5 L 200 0 L 189 0 L 181 -12 L 172 0 L 162 0 L 175 -13.5 Z" fill="${textColor}" />
    </g>
  `
      : mode === 'standalone'
      ? `
    <g id="alvryx-wordmark" transform="translate(195, 335)">
      <!-- Letra Λ estilizada -->
      <path d="M 0 0 L 11 -38 L 22 -38 L 33 0 L 23 0 L 16.5 -25 L 10 0 Z" fill="${textColor}" />
      <path d="M 40 -40 L 49 -40 L 49 0 L 40 0 Z" fill="${textColor}" />
      <path d="M 54 -28 L 63 -28 L 71 -4 L 79 -28 L 88 -28 L 76 0 L 66 0 Z" fill="${textColor}" />
      <path d="M 94 -28 L 103 -28 L 103 -22 C 106 -26 111 -28.5 116 -28.5 C 118 -28.5 120 -28 122 -27 L 119 -18 C 117 -19 114 -19.5 112 -19.5 C 107 -19.5 103 -16 103 -10 L 103 0 L 94 0 Z" fill="${textColor}" />
      <path d="M 124 -28 L 134 -28 L 142 -5 L 150 -28 L 159 -28 L 148 2 C 145 9 140 13 133 13 C 130 13 126 12 124 11 L 126 3 C 128 4 130 4.5 132 4.5 C 136 4.5 139 2.5 140 -2 L 141 -4 Z" fill="${textColor}" />
      <path d="M 162 -28 L 172 -28 L 181 -15 L 189 -28 L 199 -28 L 187 -13.5 L 200 0 L 189 0 L 181 -12 L 172 0 L 162 0 L 175 -13.5 Z" fill="${textColor}" />
    </g>
  `
      : ''
  }
</svg>`;
}

const master = getAlvryxMasterSvg({ mode: 'standalone', colorScheme: 'original', width: 600, height: 400 });
writeFileSync('C:/Users/mauri/.gemini/antigravity/scratch/nexora/scripts/test_alvryx_master.svg', master);
console.log('Saved test_alvryx_master.svg');
