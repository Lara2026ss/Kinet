'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface AlvryxLogoProps {
  variant?: 'horizontal' | 'icon' | 'wordmark' | 'light' | 'compact' | 'monochrome' | 'circle';
  size?: number;
  className?: string;
  href?: string;
  showSubtitle?: boolean;
  showWordmark?: boolean;
  animated?: boolean;
}

/**
 * ISOTIPO OFICIAL DE ALVRYX
 * Utiliza los activos vectoriales y raster canónicos extraídos con precisión
 * de la referencia visual oficial de ALVRYX (A geométrica con trazo dinámico curvo).
 */
export function AlvryxSymbolSvg({
  size = 32,
  monochrome = false,
  isCircle = false,
  animated = true,
  className = '',
}: {
  size?: number;
  color?: string;
  accentColor?: string;
  monochrome?: boolean;
  smallOptical?: boolean;
  isCircle?: boolean;
  isHovered?: boolean;
  animated?: boolean;
  className?: string;
}) {
  if (isCircle) {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src="/brand/alvryx-circle-original.png"
          alt="ALVRYX Emblem"
          width={size}
          height={size}
          className={`w-full h-full object-contain select-none ${animated ? 'alvryx-mark-entrance' : ''}`}
          priority
          unoptimized
        />
      </div>
    );
  }

  if (monochrome) {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
        style={{ width: size, height: Math.round(size * 0.72) }}
      >
        <Image
          src="/brand/alvryx-circle-original.png"
          alt="ALVRYX Monocromo"
          width={size}
          height={size}
          className={`w-full h-full object-contain select-none ${animated ? 'alvryx-mark-entrance' : ''}`}
          unoptimized
        />
      </div>
    );
  }

  // Isotipo canónico original (azul eléctrico y azul marino con trazo curvo aerodinámico)
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${className}`}
      style={{ width: size, height: Math.round(size * 0.65) }}
    >
      <Image
        src="/brand/alvryx-isotype-original.png"
        alt="ALVRYX Isotipo"
        width={size}
        height={Math.round(size * 0.65)}
        className={`w-full h-full object-contain select-none ${animated ? 'alvryx-mark-entrance' : ''}`}
        priority
        unoptimized
      />
    </div>
  );
}

/**
 * WORDMARK OFICIAL DE ALVRYX (SVG Puro Institucional)
 * Tipografía geométrica institucional 'Λlvryx' con kerning óptico.
 */
export function AlvryxWordmarkSvg({
  height = 24,
  color = '#F8FAFC',
  className = '',
}: {
  height?: number;
  color?: string;
  accentColor?: string;
  className?: string;
}) {
  const width = Math.round(height * 4.2);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 210 50"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <g transform="translate(4, 40)">
        {/* Letra Λ estilizada (Caret geométrico) */}
        <path d="M 0 0 L 11.5 -38 L 22.5 -38 L 34 0 L 23.5 0 L 17 -24 L 10.5 0 Z" fill={color} />
        {/* Letra l */}
        <path d="M 41 -40 L 50.5 -40 L 50.5 0 L 41 0 Z" fill={color} />
        {/* Letra v */}
        <path d="M 56 -28 L 65.5 -28 L 73.5 -3 L 81.5 -28 L 91 -28 L 78.5 0 L 68.5 0 Z" fill={color} />
        {/* Letra r */}
        <path d="M 97 -28 L 106.5 -28 L 106.5 -21.5 C 109.5 -26 114.5 -28.5 120 -28.5 C 122 -28.5 124 -28 126 -27 L 123 -18 C 121 -19 118.5 -19.5 116.5 -19.5 C 111 -19.5 106.5 -16 106.5 -9.5 L 106.5 0 L 97 0 Z" fill={color} />
        {/* Letra y con terminación curva distintiva */}
        <path d="M 128 -28 L 138.5 -28 L 146.5 -4.5 L 154.5 -28 L 164.5 -28 L 153 2.5 C 150 9.5 144.5 13.5 137 13.5 C 133.5 13.5 129.5 12.5 127 11.5 L 129.5 3 C 131.5 4 134 4.5 136 4.5 C 140.5 4.5 143.5 2 145 -2.5 L 146.5 -5 Z" fill={color} />
        {/* Letra x */}
        <path d="M 167 -28 L 177.5 -28 L 186.5 -14.5 L 195.5 -28 L 206 -28 L 193 -13.5 L 207 0 L 196 0 L 186.5 -12.5 L 177 0 L 166.5 0 L 180 -13.5 Z" fill={color} />
      </g>
    </svg>
  );
}

/**
 * LOGOTIPO COMPLETO CORPORATIVO DE ALVRYX
 */
export function AlvryxLogo({
  variant = 'horizontal',
  size = 32,
  className = '',
  href = '/',
  showSubtitle = true,
  showWordmark = true,
  animated = true,
}: AlvryxLogoProps) {
  const [, setIsHovered] = useState(false);
  const isLight = variant === 'light';
  const isCircle = variant === 'circle';
  const textColor = isLight ? '#080E1A' : '#F8FAFC';

  if (variant === 'icon' || isCircle) {
    const iconElement = (
      <div
        className={`inline-flex items-center justify-center ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="img"
        aria-label="ALVRYX"
      >
        <AlvryxSymbolSvg
          size={size}
          animated={animated}
          isCircle={isCircle}
        />
      </div>
    );
    return href ? <Link href={href}>{iconElement}</Link> : iconElement;
  }

  if (variant === 'wordmark') {
    const wordmarkElement = (
      <div className={`inline-flex items-center ${className}`} role="img" aria-label="ALVRYX">
        <AlvryxWordmarkSvg height={size} color={textColor} />
      </div>
    );
    return href ? <Link href={href}>{wordmarkElement}</Link> : wordmarkElement;
  }

  // Variant 'horizontal' o 'compact'
  const logoContent = (
    <div
      className={`inline-flex items-center gap-2.5 group select-none transition-opacity hover:opacity-95 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="img"
      aria-label="ALVRYX Technologies"
    >
      <AlvryxSymbolSvg
        size={size}
        animated={animated}
      />

      {showWordmark && (
        <div className="flex flex-col justify-center text-left leading-tight">
          <AlvryxWordmarkSvg
            height={Math.round(size * 0.58)}
            color={textColor}
          />
          {showSubtitle && (
            <span
              className={`font-mono tracking-[0.2em] uppercase transition-colors ${
                isLight ? 'text-slate-500' : 'text-slate-400 group-hover:text-blue-400'
              }`}
              style={{ fontSize: `${Math.max(8.5, Math.round(size * 0.25))}px` }}
            >
              TECHNOLOGIES
            </span>
          )}
        </div>
      )}
    </div>
  );

  return href ? (
    <Link href={href} className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md">
      {logoContent}
    </Link>
  ) : (
    logoContent
  );
}

// Aliases para retrocompatibilidad
export const NexoraLogo = AlvryxLogo;
export const NexoraSymbolSvg = AlvryxSymbolSvg;
export const NexoraWordmarkSvg = AlvryxWordmarkSvg;
