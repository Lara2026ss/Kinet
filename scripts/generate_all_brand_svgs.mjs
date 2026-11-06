import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BRAND_DIR = resolve('C:/Users/mauri/.gemini/antigravity/scratch/nexora/public/brand');

// 1. Master / Standalone / Symbol (ViewBox 0 0 100 100)
function getSvg({
  width = 100,
  height = 100,
  viewBox = '0 0 100 100',
  mode = 'transparent', // 'transparent' | 'card' | 'dark-app-icon'
  colorScheme = 'original', // 'original' | 'dark' | 'mono-positive' | 'mono-negative'
  isMicro = false,
} = {}) {
  let nFront = '#121419';
  let nBevel = '#272B34';
  let aL1 = '#E0836C';
  let aL2 = '#C86B52';
  let aS1 = '#9B4632';
  let aS2 = '#772F1F';

  if (colorScheme === 'dark') {
    nFront = '#F4F1EA';
    nBevel = '#C9C4B7';
  } else if (colorScheme === 'mono-positive') {
    nFront = '#08090B';
    nBevel = '#08090B';
    aL1 = '#08090B';
    aL2 = '#08090B';
    aS1 = '#08090B';
    aS2 = '#08090B';
  } else if (colorScheme === 'mono-negative') {
    nFront = '#F4F1EA';
    nBevel = '#F4F1EA';
    aL1 = '#F4F1EA';
    aL2 = '#F4F1EA';
    aS1 = '#F4F1EA';
    aS2 = '#F4F1EA';
  }

  let bgMarkup = '';
  if (mode === 'card') {
    bgMarkup = `<rect width="100%" height="100%" rx="16" fill="#08080B" />`;
  } else if (mode === 'dark-app-icon') {
    bgMarkup = `<rect width="100%" height="100%" rx="96" fill="#08080B" /><rect width="100%" height="100%" rx="96" fill="none" stroke="#262D3D" stroke-width="4"/>`;
  }

  if (isMicro) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" fill="none">
  ${bgMarkup}
  <!-- N Pilares Micro -->
  <path fill="${nFront}" d="M 18 14 L 32 14 L 32 86 L 18 86 L 14 82 L 14 18 Z M 68 14 L 82 14 L 86 18 L 86 82 L 82 86 L 68 86 Z" />
  <polygon points="14,18 18,14 18,86 14,82" fill="${nBevel}" />
  <polygon points="82,14 86,18 86,82 82,86" fill="${nBevel}" />
  <!-- N Diagonales Micro -->
  <polygon points="32,14 46,14 36,44 32,38" fill="${nFront}" />
  <polygon points="52,62 64,74 68,86 54,86" fill="${nFront}" />
  <!-- A Prisma 3D Micro -->
  <polygon points="50,26 31,59 36,59 51,33" fill="${aL1}" />
  <polygon points="51,33 36,59 41,53 50,40" fill="${aL2}" />
  <polygon points="36,59 64,59 59,53 41,53" fill="${aL2}" />
  <polygon points="31,59 36,59 64,59 69,59 65,62 35,62" fill="${aS2}" />
  <polygon points="50,26 51,33 64,59 69,59" fill="${aS1}" />
  <polygon points="51,33 50,40 59,53 64,59" fill="${aS2}" />
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" fill="none">
  ${bgMarkup}
  <!-- 1. Fuste Izquierdo con Chaflán 45° -->
  <path fill="${nFront}" d="M 18 14 L 32 14 L 32 86 L 18 86 L 14 82 L 14 18 Z" />
  <polygon points="14,18 18,14 18,86 14,82" fill="${nBevel}" />

  <!-- 2. Diagonal Superior Izquierda -->
  <path fill="${nFront}" d="M 32 14 L 46 14 L 47 28 L 35 48 L 32 42 Z" />
  <polygon points="32,14 34,16 32,42" fill="${nBevel}" />

  <!-- 3. Diagonal Inferior Derecha -->
  <path fill="${nFront}" d="M 48 64 L 61 77 L 68 86 L 54 86 L 41 73 Z" />
  <polygon points="61,77 68,86 64,86 48,64" fill="${nBevel}" />

  <!-- 4. Fuste Derecho con Chaflán 45° -->
  <path fill="${nFront}" d="M 68 14 L 82 14 L 86 18 L 86 82 L 82 86 L 68 86 Z" />
  <polygon points="82,14 86,18 86,82 82,86" fill="${nBevel}" />

  <!-- 5. A Prismática Cobre 3D -->
  <polygon points="50,26 31,59 36,59 51,33" fill="${aL1}" />
  <polygon points="51,33 36,59 41,53 50,40" fill="${aL2}" />
  <polygon points="36,59 64,59 59,53 41,53" fill="${aL2}" />
  <polygon points="31,59 36,59 64,59 69,59 65,62 35,62" fill="${aS2}" />
  <polygon points="50,26 51,33 64,59 69,59" fill="${aS1}" />
  <polygon points="51,33 50,40 59,53 64,59" fill="${aS2}" />
</svg>`;
}

// Generate assets:
const filesToGenerate = [
  {
    path: `${BRAND_DIR}/nexora-symbol.svg`,
    content: getSvg({ width: 100, height: 100, colorScheme: 'original' }),
  },
  {
    path: `${BRAND_DIR}/nexora-isotipo-master.svg`,
    content: getSvg({ width: 64, height: 64, colorScheme: 'dark' }),
  },
  {
    path: `${BRAND_DIR}/nexora-favicon-32.svg`,
    content: getSvg({ width: 32, height: 32, colorScheme: 'dark', isMicro: true }),
  },
  {
    path: `${BRAND_DIR}/nexora-favicon-24.svg`,
    content: getSvg({ width: 24, height: 24, colorScheme: 'dark', isMicro: true }),
  },
  {
    path: `${BRAND_DIR}/nexora-favicon-16.svg`,
    content: getSvg({ width: 16, height: 16, colorScheme: 'dark', isMicro: true }),
  },
  {
    path: `${BRAND_DIR}/nexora-monochrome-positive.svg`,
    content: getSvg({ width: 100, height: 100, colorScheme: 'mono-positive' }),
  },
  {
    path: `${BRAND_DIR}/nexora-monochrome-negative.svg`,
    content: getSvg({ width: 100, height: 100, colorScheme: 'mono-negative' }),
  },
  {
    path: `${BRAND_DIR}/nexora-app-icon-512.svg`,
    content: getSvg({
      width: 512,
      height: 512,
      mode: 'dark-app-icon',
      colorScheme: 'dark',
    }),
  },
];

for (const { path, content } of filesToGenerate) {
  writeFileSync(path, content, 'utf-8');
  console.log(`Generated: ${path}`);
}
