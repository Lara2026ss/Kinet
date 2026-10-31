'use client';

import React, { useRef, useState } from 'react';
import { Eye, Layers } from 'lucide-react';

interface RevealLensProps {
  primaryLayer: React.ReactNode;
  revealLayer: React.ReactNode;
  primaryLabel?: string;
  revealLabel?: string;
  lensRadius?: number;
  className?: string;
}

/**
 * Cursor-dependent Reveal Lens (Section 7.6) with full touch & keyboard deliberate toggle equivalence.
 * On fine-pointer hover, moves a circular inspection aperture across the secondary technical layer.
 * Users on touch or keyboard (or via click) can toggle full inspection mode at any time.
 */
export function RevealLens({
  primaryLayer,
  revealLayer,
  primaryLabel = 'Vista Superficial de Producto',
  revealLabel = 'Esquema Interno & Verificación',
  lensRadius = 140,
  className = '',
}: RevealLensProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const ringIndicatorRef = useRef<HTMLDivElement>(null);
  const [fullRevealMode, setFullRevealMode] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fullRevealMode || e.pointerType === 'touch' || !containerRef.current || !revealRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    revealRef.current.style.clipPath = `circle(${lensRadius}px at ${x}px ${y}px)`;
    if (ringIndicatorRef.current) {
      ringIndicatorRef.current.style.transform = `translate3d(${x - lensRadius}px, ${y - lensRadius}px, 0)`;
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    setIsHovering(true);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    if (!fullRevealMode && revealRef.current) {
      revealRef.current.style.clipPath = 'circle(0px at 50% 50%)';
    }
  };

  const toggleFullReveal = () => {
    const next = !fullRevealMode;
    setFullRevealMode(next);
    if (revealRef.current) {
      revealRef.current.style.clipPath = next
        ? 'circle(150% at 50% 50%)'
        : 'circle(0px at 50% 50%)';
    }
  };

  return (
    <div className={`relative select-none ${className}`}>
      {/* Deliberate Control Bar (Accessible for Keyboard, Touch & Mouse) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-surface border border-border border-b-0">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-accent inline-block" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
            {fullRevealMode ? revealLabel : primaryLabel}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-block font-mono text-[10px] text-text-tertiary">
            Desliza el cursor para lente de inspección o alterna capa completa →
          </span>
          <button
            type="button"
            data-testid="reveal-lens-toggle"
            onClick={toggleFullReveal}
            aria-pressed={fullRevealMode}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono uppercase tracking-wider bg-surface-elevated border border-border hover:border-accent text-text-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            {fullRevealMode ? (
              <>
                <Layers className="w-3.5 h-3.5 text-accent" />
                <span>Volver a Superficie</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-accent" />
                <span>Inspeccionar Rayos-X</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Dual-Layer Viewport */}
      <div
        ref={containerRef}
        data-cursor="media"
        data-cursor-label="X-RAY"
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden border border-border bg-background"
      >
        {/* Base Layer */}
        <div className="w-full h-full">{primaryLayer}</div>

        {/* Clipped Technical Reveal Layer */}
        <div
          ref={revealRef}
          aria-hidden={!fullRevealMode}
          className="absolute inset-0 bg-[#0B0D12] transition-[clip-path] duration-75 ease-out pointer-events-none"
          style={{
            clipPath: fullRevealMode ? 'circle(150% at 50% 50%)' : 'circle(0px at 50% 50%)',
          }}
        >
          {revealLayer}
        </div>

        {/* Optical Lens Rim Indicator */}
        {isHovering && !fullRevealMode && (
          <div
            ref={ringIndicatorRef}
            className="pointer-events-none absolute top-0 left-0 rounded-full border border-accent/70 shadow-[0_0_24px_rgba(200,109,81,0.2)] z-20"
            style={{
              width: lensRadius * 2,
              height: lensRadius * 2,
            }}
          >
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-background border border-accent/60 font-mono text-[9px] text-accent tracking-widest uppercase">
              LENS · SHA-256 / ARCH
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
