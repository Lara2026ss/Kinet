'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';

export interface NexoraLogoProps {
  variant?: 'horizontal' | 'icon' | 'wordmark' | 'light' | 'compact' | 'monochrome';
  size?: number;
  className?: string;
  href?: string;
  showSubtitle?: boolean;
  showWordmark?: boolean;
  animated?: boolean;
}

export function NexoraSymbolSvg({
  size = 28,
  color = 'currentColor',
  accentColor = '#C86D51',
  monochrome = false,
  smallOptical = false,
  isHovered = false,
  animated = true,
  className = '',
}: {
  size?: number;
  color?: string;
  accentColor?: string;
  monochrome?: boolean;
  smallOptical?: boolean;
  isHovered?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const useAnim = animated && !prefersReducedMotion;
  const coreColor = monochrome ? color : accentColor;

  // Optical calibration for small sizes (16px - 22px): wider negative channels and bolder core prism
  if (smallOptical || size <= 22) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        {/* Monolith Pillars in compound path with evenodd */}
        <path
          fill={color}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 5 59 L 5 14 L 16 5 L 43 5 L 36 18 L 19 18 L 19 49 L 5 59 Z M 59 5 L 59 50 L 48 59 L 21 59 L 28 46 L 45 46 L 45 15 L 59 5 Z"
        />
        {/* Suspended Precision Prism */}
        <polygon fill={coreColor} points="23,21 37,18 41,43 27,46" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 overflow-visible ${className}`}
    >
      {/* Left Ascending Architectural Monolith with 45° Chamfer & Precision Notch */}
      <motion.path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 7 55 L 7 15.5 L 15.5 7 L 44.5 7 L 39 16.5 L 18.5 16.5 L 18.5 49.5 L 7 55 Z"
        initial={useAnim ? { opacity: 0, y: 5 } : false}
        animate={
          useAnim
            ? {
                opacity: 1,
                y: isHovered ? -1.8 : 0,
                x: isHovered ? -1 : 0,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }}
      />

      {/* Right Descending Architectural Monolith (Counter-phase symmetry) */}
      <motion.path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 57 9 L 57 48.5 L 48.5 57 L 19.5 57 L 25 47.5 L 45.5 47.5 L 45.5 14.5 L 57 9 Z"
        initial={useAnim ? { opacity: 0, y: -5 } : false}
        animate={
          useAnim
            ? {
                opacity: 1,
                y: isHovered ? 1.8 : 0,
                x: isHovered ? 1 : 0,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }}
      />

      {/* Central Kinetic Keystone Prism (Subtle Alvryx oblique tension) */}
      <motion.g
        style={{ originX: '32px', originY: '32px' }}
        initial={useAnim ? { scale: 0.65, opacity: 0 } : false}
        animate={
          useAnim
            ? {
                scale: isHovered ? 1.08 : 1,
                rotate: isHovered ? -4 : 0,
                opacity: 1,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 460, damping: 28, mass: 0.6 }}
      >
        <polygon fill={coreColor} points="24.5,22.5 36.2,19.5 39.5,41.5 27.8,44.5" />
        {/* Optical Facet Split Line */}
        {!monochrome && (
          <line
            x1="26.5"
            y1="33.5"
            x2="37.5"
            y2="30.5"
            stroke={color === '#090B0F' ? '#F4F1EA' : '#050608'}
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
        )}
      </motion.g>
    </svg>
  );
}

export function NexoraWordmarkSvg({
  height = 18,
  color = 'currentColor',
  accentColor = '#C86D51',
  monochrome = false,
  className = '',
}: {
  height?: number;
  color?: string;
  accentColor?: string;
  monochrome?: boolean;
  className?: string;
}) {
  const width = Math.round(height * (206 / 32));
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 206 32"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* N */}
      <path
        fill={color}
        d="M 2 28 L 2 4 L 7.5 4 L 19.2 19.8 L 19.2 4 L 24.4 4 L 24.4 28 L 18.9 28 L 7.2 12.2 L 7.2 28 L 2 28 Z"
      />
      {/* E (Architectural split middle bar) */}
      <path
        fill={color}
        d="M 35 28 L 35 4 L 55.5 4 L 55.5 8.4 L 40.4 8.4 L 40.4 13.8 L 51.8 13.8 L 53.6 18.0 L 40.4 18.0 L 40.4 23.6 L 55.5 23.6 L 55.5 28 L 35 28 Z"
      />
      {/* X (Precision kinetic intersection) */}
      <path
        fill={color}
        d="M 65.5 28 L 75.2 15.8 L 66.4 4 L 72.5 4 L 78.5 12.4 L 84.5 4 L 90.6 4 L 81.8 15.8 L 91.5 28 L 85.4 28 L 78.5 19.0 L 71.6 28 L 65.5 28 Z"
      />
      {/* O (Octagonal chamfered aperture matching isotipo) */}
      <path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 108.5 4 L 120.5 4 L 128 11.2 L 128 20.8 L 120.5 28 L 108.5 28 L 101 20.8 L 101 11.2 L 108.5 4 Z M 110.8 8.4 L 106.4 12.6 L 106.4 19.4 L 110.8 23.6 L 118.2 23.6 L 122.6 19.4 L 122.6 12.6 L 118.2 8.4 L 110.8 8.4 Z"
      />
      {/* R */}
      <path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 139 28 L 139 4 L 154.2 4 L 162.2 10.4 L 162.2 14.8 L 156.5 19.0 L 163.5 28 L 157.4 28 L 151.0 19.4 L 144.4 19.4 L 144.4 28 L 139 28 Z M 144.4 8.4 L 144.4 15.2 L 152.8 15.2 L 156.8 12.4 L 156.8 11.2 L 152.8 8.4 L 144.4 8.4 Z"
      />
      {/* A (Alvryx Keystone Bridge) */}
      <path
        fill={color}
        d="M 183.5 4 L 190.0 4 L 201 28 L 195.2 28 L 186.8 9.2 L 178.4 28 L 172.6 28 L 183.5 4 Z"
      />
      <polygon
        fill={monochrome ? color : accentColor}
        points="180.8,19.2 192.8,19.2 194.4,23.2 179.2,23.2"
      />
    </svg>
  );
}

export function NexoraLogo({
  variant = 'horizontal',
  size = 28,
  className = '',
  href = '/',
  showSubtitle = false,
  showWordmark = true,
  animated = true,
}: NexoraLogoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const effectiveVariant = showWordmark === false ? 'icon' : variant;
  const isLight = effectiveVariant === 'light';
  const isMono = effectiveVariant === 'monochrome';
  const fgColor = isLight ? '#090B0F' : '#F4F2ED';
  const accentColor = isLight ? '#9B4E36' : '#C86D51';

  let inner: React.ReactNode = null;

  if (effectiveVariant === 'icon') {
    inner = (
      <NexoraSymbolSvg
        size={size}
        color={fgColor}
        accentColor={accentColor}
        monochrome={isMono}
        isHovered={isHovered}
        animated={animated}
      />
    );
  } else if (variant === 'wordmark') {
    inner = (
      <NexoraWordmarkSvg
        height={Math.max(14, Math.round(size * 0.65))}
        color={fgColor}
        accentColor={accentColor}
        monochrome={isMono}
      />
    );
  } else if (variant === 'compact') {
    inner = (
      <div className="inline-flex items-center gap-2.5">
        <NexoraSymbolSvg
          size={Math.round(size * 0.88)}
          color={fgColor}
          accentColor={accentColor}
          smallOptical
          isHovered={isHovered}
          animated={animated}
        />
        <NexoraWordmarkSvg
          height={Math.max(12, Math.round(size * 0.48))}
          color={fgColor}
          accentColor={accentColor}
        />
      </div>
    );
  } else {
    const wordmarkHeight = showSubtitle
      ? Math.max(13, Math.round(size * 0.46))
      : Math.max(14, Math.round(size * 0.54));

    inner = (
      <div className="inline-flex items-center gap-3">
        <NexoraSymbolSvg
          size={size}
          color={fgColor}
          accentColor={accentColor}
          monochrome={isMono}
          isHovered={isHovered}
          animated={animated}
        />
        <span
          className={`h-5 w-[1.25px] shrink-0 transition-transform duration-300 ${
            isLight ? 'bg-[#090B0F]/25' : 'bg-white/20'
          } ${isHovered ? 'scale-y-125 bg-accent' : ''}`}
          aria-hidden="true"
        />
        <div className="flex flex-col justify-center">
          <NexoraWordmarkSvg
            height={wordmarkHeight}
            color={fgColor}
            accentColor={accentColor}
            monochrome={isMono}
          />
          {showSubtitle && (
            <span
              className={`font-mono text-[8.5px] uppercase tracking-[0.2em] mt-1 leading-none transition-colors ${
                isLight ? 'text-ink-tertiary' : 'text-text-tertiary group-hover:text-text-secondary'
              }`}
            >
              ECOSYSTEM BY ALVRYX
            </span>
          )}
        </div>
      </div>
    );
  }

  const wrapper = (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`inline-flex items-center select-none ${className}`}
      aria-label="NEXORA — Your Digital Ecosystem by Alvryx"
    >
      {inner}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        data-cursor="interactive"
        className="inline-flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm group"
      >
        {wrapper}
      </Link>
    );
  }

  return wrapper;
}
