import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const brandDir = resolve("public", "brand");
const conceptsDir = resolve(brandDir, "concepts");

mkdirSync(conceptsDir, { recursive: true });

/**
 * 5 ARCHITECTURAL EMBLEM CONCEPTS (64x64 coordinate grid, pure vector, true negative space)
 * Designed so NEXORA has an iconic standalone symbol (NOT an ordinary letter 'A'),
 * while subtly encoding the N-portal and A-apex in structural negative space.
 */

// Concept 01 (SELECTED WINNER): ARCHITECTURAL MONOLITH PORTAL (N-Gate + Subtle Negative A-Vault)
// Left & right monolithic bevelled towers linked by a 45° structural bridge and crowned by a precision lintel arch.
// The negative space below the diagonal bridge carves an ascending architectural portal (subtle A-void), while the outer silhouette forms an unmistakable NEXORA monolith.
const concept01Paths = (fill = "currentColor") => `
  <!-- Left Monolithic Tower + Upper Lintel Cantilever -->
  <path fill="${fill}" d="M 8 56 L 8 14 L 16 6 L 44 6 L 44 16 L 20 16 L 20 56 L 8 56 Z"/>
  <!-- Right Monolithic Tower + Lower Threshold -->
  <path fill="${fill}" d="M 56 8 L 56 50 L 48 58 L 25 58 L 29.5 48 L 44 48 L 44 8 L 56 8 Z"/>
  <!-- Central Kinetic Diagonal Nexus Beam (Piercing the Negative Portal with 3px Optical Gaps) -->
  <polygon fill="${fill}" points="24,20 35,20 40,44 29,44"/>
`;

// Small-size optical calibration (16px / 24px): slightly wider negative channels (4.5px gap) so it never clogs at 16x16
const concept01SmallPaths = (fill = "currentColor") => `
  <path fill="${fill}" d="M 6 58 L 6 14 L 15 5 L 43 5 L 43 16.5 L 19 16.5 L 19 58 L 6 58 Z"/>
  <path fill="${fill}" d="M 58 6 L 58 50 L 49 59 L 25 59 L 30 47.5 L 45 47.5 L 45 6 L 58 6 Z"/>
  <polygon fill="${fill}" points="24,21 35.5,21 40,43 28.5,43"/>
`;

// Concept 02: INTERLOCKING NEXUS (Two Interwoven Isometric Brackets with Optical Negative Gaps)
const concept02Paths = (fill = "currentColor") => `
  <path fill="${fill}" d="M 6 42 L 6 16 L 16 6 L 48 6 L 48 17 L 18 17 L 18 30 L 36 30 L 36 41 L 18 41 L 6 42 Z"/>
  <path fill="${fill}" d="M 58 22 L 58 48 L 48 58 L 16 58 L 16 47 L 46 47 L 46 34 L 28 34 L 28 23 L 46 23 L 58 22 Z"/>
`;

// Concept 03: MONOLITHIC APERTURE VAULT (Stepped Brutalist Sanctum & Cantilever Key)
const concept03Paths = (fill = "currentColor") => `
  <path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="
    M 14 6 L 50 6 L 58 14 L 58 58 L 46 58 L 46 18 L 18 18 L 18 58 L 6 58 L 6 14 L 14 6 Z
  "/>
  <path fill="${fill}" d="M 23 58 L 23 26 L 41 26 L 41 36 L 33 36 L 33 58 L 23 58 Z"/>
  <rect x="36" y="42" width="6" height="16" fill="${fill}"/>
`;

// Concept 04: IMPOSSIBLE TRI-PLANE NEXUS (Three Interlocking 60° Isometric Beams around Negative Hex Core)
const concept04Paths = (fill = "currentColor") => `
  <!-- Top-Left Beam -->
  <polygon fill="${fill}" points="32,5 54,17.5 45,23 32,15.5 16,25 16,45 7,40 7,19.5"/>
  <!-- Right-Bottom Beam -->
  <polygon fill="${fill}" points="57,22 57,44.5 32,59 11,47 20,41.5 32,48.5 48,39 48,27"/>
  <!-- Inner Rising A-Spire in Negative Sanctuary -->
  <polygon fill="${fill}" points="32,22 41,38 34.5,38 32,32.5 29.5,38 23,38"/>
`;

// Concept 05: KINETIC SYMMETRY ARCH (Split Monolithic Arch with Suspended Keystone & Twin Buttresses)
const concept05Paths = (fill = "currentColor") => `
  <path fill="${fill}" d="M 29.5 6 L 29.5 18 C 21 19.2 16 25.5 16 35 L 16 58 L 6 58 L 6 34 C 6 18 15.5 7.2 29.5 6 Z"/>
  <path fill="${fill}" d="M 34.5 6 C 48.5 7.2 58 18 58 34 L 58 58 L 48 58 L 48 35 C 48 25.5 43 19.2 34.5 18 L 34.5 6 Z"/>
  <polygon fill="${fill}" points="29,25 35,25 43,58 34.5,58 32,45 29.5,58 21,58"/>
`;

const concepts = [
  {
    id: "concept-01-architectural-aperture",
    code: "01",
    name: "ARCHITECTURAL APERTURE",
    principle: "Monolithic N-Portal & Negative-Space Vault",
    render: concept01Paths,
  },
  {
    id: "concept-02-interlocking-nexus",
    code: "02",
    name: "INTERLOCKING NEXUS",
    principle: "Dual Orthogonal Interwoven Beams",
    render: concept02Paths,
  },
  {
    id: "concept-03-monolithic-slit-gate",
    code: "03",
    name: "MONOLITHIC APERTURE VAULT",
    principle: "Stepped Brutalist Frame & Cantilever",
    render: concept03Paths,
  },
  {
    id: "concept-04-spatial-negative-portal",
    code: "04",
    name: "SPATIAL TRI-PLANE NEXUS",
    principle: "Axonometric Planes & Inner Spire",
    render: concept04Paths,
  },
  {
    id: "concept-05-kinetic-symmetry-emblem",
    code: "05",
    name: "KINETIC SYMMETRY ARCH",
    principle: "Split Compression Arch & Buttresses",
    render: concept05Paths,
  },
];

for (const c of concepts) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" role="img" aria-label="NEXORA ${c.name}">
  <title>NEXORA — ${c.name} (${c.principle})</title>
  ${c.render("#F4F3EF")}
</svg>\n`;
  writeFileSync(resolve(conceptsDir, `${c.id}.svg`), svg, "utf8");
}

/**
 * CUSTOM BESPOKE WORDMARK GEOMETRY ("NEXORA")
 * ViewBox: 0 0 204 32
 * Features an architectural notch on the N and A and a precision 54-degree X intersection.
 */
const wordmarkPaths = (fill = "currentColor") => `
  <!-- N (x: 2..24) -->
  <path fill="${fill}" d="M 2 28 L 2 4 L 7.4 4 L 19.0 19.8 L 19.0 4 L 24 4 L 24 28 L 18.6 28 L 7.0 12.2 L 7.0 28 L 2 28 Z"/>
  <!-- E (x: 36..56) -->
  <path fill="${fill}" d="M 36 28 L 36 4 L 56 4 L 56 8.4 L 41.0 8.4 L 41.0 13.8 L 53.0 13.8 L 53.0 18.0 L 41.0 18.0 L 41.0 23.6 L 56 23.6 L 56 28 L 36 28 Z"/>
  <!-- X (x: 67..91) -->
  <path fill="${fill}" d="M 66.8 28 L 76.2 15.8 L 67.6 4 L 73.4 4 L 79.2 12.3 L 85.0 4 L 90.8 4 L 82.2 15.8 L 91.6 28 L 85.8 28 L 79.2 19.2 L 72.6 28 L 66.8 28 Z"/>
  <!-- O (x: 102..128) — Architectural Octagonal-Superellipse Ring -->
  <path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="
    M 109.5 4 L 120.5 4 L 128 11.2 L 128 20.8 L 120.5 28 L 109.5 28 L 102 20.8 L 102 11.2 L 109.5 4 Z
    M 111.5 8.4 L 107.0 12.8 L 107.0 19.2 L 111.5 23.6 L 118.5 23.6 L 123.0 19.2 L 123.0 12.8 L 118.5 8.4 L 111.5 8.4 Z
  "/>
  <!-- R (x: 140..164) -->
  <path fill="${fill}" fill-rule="evenodd" clip-rule="evenodd" d="
    M 140 28 L 140 4 L 154.5 4 L 162.5 10.5 L 162.5 14.5 L 157.0 18.8 L 163.8 28 L 158.0 28 L 151.8 19.4 L 145.0 19.4 L 145.0 28 L 140 28 Z
    M 145.0 8.4 L 145.0 15.2 L 153.2 15.2 L 157.2 12.4 L 157.2 11.2 L 153.2 8.4 L 145.0 8.4 Z
  "/>
  <!-- A (x: 173..200) — Architectural Open-Bridge A -->
  <path fill="${fill}" d="
    M 183.4 4 L 189.6 4 L 200 28 L 194.4 28 L 186.5 9.2 L 178.6 28 L 173 28 L 183.4 4 Z
  "/>
  <polygon fill="${fill}" points="181.2,19.5 191.8,19.5 193.4,23.5 179.6,23.5"/>
`;

const wordmarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 202 32" width="202" height="32" fill="none" role="img" aria-label="NEXORA">
  <title>NEXORA Wordmark</title>
  ${wordmarkPaths("#F4F3EF")}
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-wordmark.svg"), wordmarkSvg, "utf8");

// 1. Master Isotipo (64x64)
const masterIsotipoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" role="img" aria-label="NEXORA Architectural Portal Symbol">
  <title>NEXORA — Architectural Monolith Portal Master Isotype</title>
  ${concept01Paths("#F4F3EF")}
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-isotipo-master.svg"), masterIsotipoSvg, "utf8");

// 2. Monochrome Positive (Black on Light)
const monoPositiveSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" role="img" aria-label="NEXORA Symbol Monochrome Positive">
  <title>NEXORA — Monochrome Positive</title>
  ${concept01Paths("#0A0B0E")}
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-monochrome-positive.svg"), monoPositiveSvg, "utf8");

// 3. Monochrome Negative (White on Dark)
const monoNegativeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" role="img" aria-label="NEXORA Symbol Monochrome Negative">
  <title>NEXORA — Monochrome Negative</title>
  ${concept01Paths("#FAF9F5")}
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-monochrome-negative.svg"), monoNegativeSvg, "utf8");

// 4. Horizontal Lockup (Dark Theme Default)
const horizontalLockupSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 284 48" width="284" height="48" fill="none" role="img" aria-label="NEXORA — Your Digital Ecosystem by Alvryx">
  <title>NEXORA — Your Digital Ecosystem by Alvryx</title>
  <g transform="translate(0, 2) scale(0.6875)">
    ${concept01Paths("#F4F3EF")}
  </g>
  <rect x="54" y="8" width="1.25" height="32" fill="#C86D51" opacity="0.85"/>
  <g transform="translate(66, 8) scale(1)">
    ${wordmarkPaths("#F4F3EF")}
  </g>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-logo-horizontal.svg"), horizontalLockupSvg, "utf8");

// 5. Light Variation Lockup
const lightVariantSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 284 48" width="284" height="48" fill="none" role="img" aria-label="NEXORA — Light Lockup">
  <title>NEXORA — Light Variation</title>
  <g transform="translate(0, 2) scale(0.6875)">
    ${concept01Paths("#0A0B0E")}
  </g>
  <rect x="54" y="8" width="1.25" height="32" fill="#B85A3E" opacity="0.9"/>
  <g transform="translate(66, 8) scale(1)">
    ${wordmarkPaths("#0A0B0E")}
  </g>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-variant-light.svg"), lightVariantSvg, "utf8");

// 6. Compact Lockup
const compactLockupSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 40" width="180" height="40" fill="none" role="img" aria-label="NEXORA Compact Lockup">
  <title>NEXORA — Compact Lockup</title>
  <g transform="translate(0, 4) scale(0.5)">
    ${concept01SmallPaths("#F4F3EF")}
  </g>
  <g transform="translate(40, 8) scale(0.68)">
    ${wordmarkPaths("#F4F3EF")}
  </g>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-lockup-compact.svg"), compactLockupSvg, "utf8");

// 7. Optical Favicon 16x16
const favicon16Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="16" height="16" fill="none" role="img" aria-label="NEXORA 16px Favicon">
  <rect width="64" height="64" rx="12" fill="#0A0B0E"/>
  <g transform="translate(4, 4) scale(0.875)">
    ${concept01SmallPaths("#F4F3EF")}
  </g>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-favicon-16.svg"), favicon16Svg, "utf8");

// 8. Optical Favicon 32x32
const favicon32Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32" fill="none" role="img" aria-label="NEXORA 32px Favicon">
  <rect width="64" height="64" rx="14" fill="#0A0B0E"/>
  <g transform="translate(4, 4) scale(0.875)">
    ${concept01Paths("#F4F3EF")}
  </g>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-favicon-32.svg"), favicon32Svg, "utf8");

// 9. PWA / App Icon 512x512
const appIcon512Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none" role="img" aria-label="NEXORA 512px App Icon">
  <rect width="512" height="512" rx="112" fill="#0A0B0E"/>
  <rect x="16" y="16" width="480" height="480" rx="96" stroke="#F4F3EF" stroke-opacity="0.08" stroke-width="2"/>
  <g transform="translate(72, 64) scale(5.75)">
    ${concept01Paths("#F4F3EF")}
  </g>
  <rect x="206" y="424" width="100" height="6" fill="#C86D51"/>
</svg>\n`;
writeFileSync(resolve(brandDir, "nexora-app-icon-512.svg"), appIcon512Svg, "utf8");

// 10. Five-Concept Comparison Board SVG
const substrates = [
  { label: "BLACK (#08090B)", bg: "#08090B", fg: "#F4F3EF", border: "#1E2026" },
  { label: "WHITE (#FAF9F5)", bg: "#FAF9F5", fg: "#0A0B0E", border: "#DCD9D0" },
  { label: "LIGHT NEUTRAL (#E5E3DC)", bg: "#E5E3DC", fg: "#121418", border: "#C8C5BC" },
  { label: "DARK NEUTRAL (#14171C)", bg: "#14171C", fg: "#F4F3EF", border: "#262B33" },
];

let boardColumns = "";
concepts.forEach((c, idx) => {
  const xOffset = 48 + idx * 272;
  const isWinner = idx === 0;
  const cardStroke = isWinner ? "#C86D51" : "#22262E";
  const cardStrokeWidth = isWinner ? 2 : 1;

  let substrateBlocks = "";
  substrates.forEach((sub, sIdx) => {
    const ySub = 180 + sIdx * 96;
    substrateBlocks += `
      <g transform="translate(16, ${ySub})">
        <rect width="224" height="82" rx="4" fill="${sub.bg}" stroke="${sub.border}" stroke-width="1"/>
        <text x="12" y="18" fill="${sub.fg}" opacity="0.55" font-size="9" font-family="monospace">${sub.label}</text>
        <g transform="translate(20, 24) scale(0.75)">
          ${c.render(sub.fg)}
        </g>
        <g transform="translate(78, 34) scale(0.62)">
          ${wordmarkPaths(sub.fg)}
        </g>
      </g>
    `;
  });

  let scaleLadder = "";
  let curX = 16;
  [16, 24, 32, 48, 64].forEach((sz) => {
    const scaleFactor = sz / 64;
    const yPos = 640 + (64 - sz);
    const renderFn = sz <= 24 && idx === 0 ? concept01SmallPaths : c.render;
    scaleLadder += `
      <g transform="translate(${curX}, ${yPos}) scale(${scaleFactor})">
        ${renderFn("#F4F3EF")}
      </g>
      <text x="${curX + sz / 2}" y="722" fill="#8E9299" font-size="9" font-family="monospace" text-anchor="middle">${sz}</text>
    `;
    curX += sz + 14;
  });

  boardColumns += `
    <g transform="translate(${xOffset}, 110)">
      <rect width="256" height="860" rx="6" fill="#0D0F13" stroke="${cardStroke}" stroke-width="${cardStrokeWidth}"/>
      ${isWinner ? `<rect x="16" y="16" width="128" height="20" rx="2" fill="#C86D51"/><text x="80" y="29" fill="#08090B" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">SELECTED MASTER MARK</text>` : `<text x="16" y="29" fill="#8E9299" font-size="10" font-family="monospace">CANDIDATE ${c.code}</text>`}
      <text x="16" y="54" fill="#F4F3EF" font-size="13" font-weight="bold" font-family="sans-serif">${c.name}</text>
      <text x="16" y="72" fill="#8E9299" font-size="10" font-family="monospace">${c.principle}</text>

      <g transform="translate(84, 84) scale(1.35)">
        ${c.render("#F4F3EF")}
      </g>

      ${substrateBlocks}

      <text x="16" y="618" fill="#8E9299" font-size="10" font-family="monospace">OPTICAL SCALE LADDER (16–64PX)</text>
      ${scaleLadder}

      <text x="16" y="754" fill="#8E9299" font-size="10" font-family="monospace">128PX MASTER VECTOR</text>
      <g transform="translate(84, 762) scale(1.35)">
        ${c.render("#F4F3EF")}
      </g>
    </g>
  `;
});

const comparisonBoardSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 1020" width="1440" height="1020" fill="none">
  <rect width="1440" height="1020" fill="#08090B"/>
  <text x="48" y="48" fill="#F4F3EF" font-size="22" font-weight="bold" font-family="sans-serif" letter-spacing="1">NEXORA BRAND RECONSTRUCTION — FIVE GEOMETRIC CONCEPTS</text>
  <text x="48" y="74" fill="#8E9299" font-size="12" font-family="monospace">True Negative-Space Vector Construction · Tested across 4 Substrates &amp; 7 Optical Scales (16px–512px)</text>
  <line x1="48" y1="90" x2="1392" y2="90" stroke="#1E2026" stroke-width="1"/>
  ${boardColumns}
</svg>\n`;

writeFileSync(resolve(brandDir, "nexora-five-concepts-board.svg"), comparisonBoardSvg, "utf8");
console.log("Updated 5 architectural emblem concepts and re-exported brand assets.");
