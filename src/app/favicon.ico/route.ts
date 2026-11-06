import { NextResponse } from 'next/server';

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="32" height="32" fill="none">
  <rect width="100" height="100" rx="22" fill="#050B17"/>
  <circle cx="50" cy="50" r="42" fill="#0A1628" stroke="#1D4ED8" stroke-width="1.5" />
  <g transform="translate(14, 16) scale(0.72)">
    <path d="M 12 84 L 28 84 L 52 24 L 38 24 Z" fill="#FFFFFF" />
    <path d="M 38 24 L 52 24 L 56 14 L 43 14 Z" fill="#FFFFFF" />
    <path d="M 52 24 L 64 24 L 73 43 C 67 46 61 49 56 53 Z" fill="#FFFFFF" />
    <path d="M 64 61 L 73 84 L 88 84 L 77 56 C 72 58 68 60 64 61 Z" fill="#FFFFFF" />
    <path d="M 23 78 C 34 67 49 51 66 43 C 77 38 88 36 99 36 C 84 40 70 47 57 57 C 45 67 33 76 23 78 Z" fill="#FFFFFF" />
  </g>
</svg>`;

export async function GET() {
  return new NextResponse(FAVICON_SVG, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400, immutable',
    },
  });
}
