'use client';

import React from 'react';
import Link from 'next/link';

export interface AlvryxLogoProps {
  variant?: 'horizontal' | 'icon' | 'stacked' | 'light' | 'compact' | 'monochrome' | 'circle' | 'wordmark';
  size?: number;
  className?: string;
  href?: string;
  showSubtitle?: boolean;
  showWordmark?: boolean;
  animated?: boolean;
}

/**
 * ISOTIPO OFICIAL DE ALVRYX
 * Usa directamente los recortes limpios de la hoja oficial de identidad ALVRYX
 * (sin recreaciones vectoriales aproximadas).
 */
export function AlvryxSymbolSvg({
  size = 32,
  isCircle = false,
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
      <span
        className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/brand/alvryx-official-circle-badge.png"
          alt="ALVRYX"
          width={size}
          height={size}
          className="w-full h-full object-contain select-none"
          draggable={false}
        />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: Math.round(size * 1.25), height: size }}
    >
      <img
        src="/brand/alvryx-official-mark.png"
        alt="ALVRYX"
        width={Math.round(size * 1.25)}
        height={size}
        className="w-full h-full object-contain select-none"
        draggable={false}
      />
    </span>
  );
}

/**
 * LOGOTIPO CORPORATIVO OFICIAL DE ALVRYX
 * Renderiza los lockups oficiales recortados con transparencia real.
 */
export function AlvryxLogo({
  variant = 'horizontal',
  size = 32,
  className = '',
  href = '/',
}: AlvryxLogoProps) {
  let src = '/brand/alvryx-official-horizontal-darkbg.png';
  let width = Math.round(size * 4.4);
  let height = size;

  if (variant === 'light') {
    src = '/brand/alvryx-official-horizontal.png';
  } else if (variant === 'stacked') {
    src = '/brand/alvryx-official-stacked-darkbg.png';
    width = Math.round(size * 1.55);
    height = size;
  } else if (variant === 'icon') {
    src = '/brand/alvryx-official-mark.png';
    width = Math.round(size * 1.3);
    height = size;
  } else if (variant === 'circle') {
    src = '/brand/alvryx-official-circle-badge.png';
    width = size;
    height = size;
  }

  const content = (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt="ALVRYX"
        width={width}
        height={height}
        style={{ height: `${height}px`, width: 'auto' }}
        className="object-contain select-none"
        draggable={false}
      />
    </span>
  );

  return href ? (
    <Link
      href={href}
      aria-label="ALVRYX, inicio"
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FD8E8] rounded-md"
    >
      {content}
    </Link>
  ) : (
    content
  );
}

// Retrocompatibilidad con importaciones existentes
export const AlvryxWordmarkSvg = AlvryxLogo;
export const NexoraLogo = AlvryxLogo;
export const NexoraSymbolSvg = AlvryxSymbolSvg;
export const NexoraWordmarkSvg = AlvryxLogo;
