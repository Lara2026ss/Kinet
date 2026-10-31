'use client';

import React, { useState } from 'react';
import { NexoraLogo, NexoraSymbolSvg, NexoraWordmarkSvg } from '@/components/brand/NexoraLogo';
import { Eye, Grid, Sun, Moon, Check } from 'lucide-react';

/**
 * Interactive Brand Identity Specification Sheet.
 * Demonstrates the refined NEXORA Architectural Monolith emblem & wordmark
 * across dark obsidian (#050608) and editorial ivory (#F4F1EA) substrates,
 * optical scaling (16px to 128px), construction geometry, and monochrome lockups.
 */
export function BrandIdentitySheet() {
  const [showConstructionGrid, setShowConstructionGrid] = useState(true);
  const [activeSubstrate, setActiveSubstrate] = useState<'dual' | 'dark' | 'light'>('dual');
  const [hoverTrigger, setHoverTrigger] = useState(false);

  return (
    <div className="rounded-xl border border-border overflow-hidden surface-depth-dark">
      {/* Top Toolbar */}
      <div className="px-6 py-4 border-b border-border bg-[#07090D] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-text-primary font-semibold">
            SISTEMA DE IDENTIDAD // NEXORA GEOMETRIC MONOLITH v3.0
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowConstructionGrid((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs border transition-colors ${
              showConstructionGrid
                ? 'bg-surface-elevated text-text-primary border-accent/60'
                : 'bg-surface text-text-secondary border-border hover:text-text-primary'
            }`}
          >
            <Grid className="w-3.5 h-3.5 text-accent" />
            <span>Retícula 64×64</span>
          </button>

          <button
            type="button"
            onClick={() => setHoverTrigger((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs bg-surface text-text-secondary border border-border hover:text-text-primary transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-domain-coldgas" />
            <span>Simular Hover Cinético</span>
          </button>

          <div className="inline-flex rounded-md border border-border bg-background p-0.5 font-mono text-[11px]">
            {(['dual', 'dark', 'light'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setActiveSubstrate(mode)}
                className={`px-2.5 py-1 rounded transition-colors uppercase ${
                  activeSubstrate === mode
                    ? 'bg-surface-ivory text-ink-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {mode === 'dual' ? 'Contraste Dual' : mode === 'dark' ? 'Obsidiana' : 'Marfil'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Dual-Substrate Showcase */}
      <div
        className={`grid grid-cols-1 ${
          activeSubstrate === 'dual' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
        } divide-y lg:divide-y-0 lg:divide-x divide-border`}
      >
        {/* SUBSTRATE 01: Deep Obsidian (#050608) */}
        {(activeSubstrate === 'dual' || activeSubstrate === 'dark') && (
          <div
            onMouseEnter={() => setHoverTrigger(true)}
            onMouseLeave={() => setHoverTrigger(false)}
            className="p-8 sm:p-10 bg-[#050608] bg-architectural-grid flex flex-col justify-between min-h-[340px]"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary">
              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                <Moon className="w-3.5 h-3.5 text-accent" />
                <span>SUSTRATO 01 // OBSIDIANA PROFUNDA (#050608)</span>
              </span>
              <span>CONTRASTE 17.4 : 1 (AAA)</span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center gap-6 relative">
              {showConstructionGrid && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                  <div className="w-56 h-28 border border-dashed border-accent/60" />
                </div>
              )}
              <NexoraLogo variant="horizontal" size={48} showSubtitle href="" />

              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-border/70 w-full">
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg size={28} color="#F4F2ED" isHovered={hoverTrigger} />
                  <span className="font-mono text-[10px] text-text-tertiary">MASTER 28PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg size={20} color="#F4F2ED" smallOptical />
                  <span className="font-mono text-[10px] text-text-tertiary">OPTICAL 16/20PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg size={28} color="#F4F2ED" monochrome />
                  <span className="font-mono text-[10px] text-text-tertiary">MONO NEGATIVE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary border-t border-border pt-3">
              <span>PRIMARIO: #F4F2ED (ALABASTRO)</span>
              <span>KEYSTONE: #C86D51 (COBRE)</span>
            </div>
          </div>
        )}

        {/* SUBSTRATE 02: Architectural Ivory (#F4F1EA) */}
        {(activeSubstrate === 'dual' || activeSubstrate === 'light') && (
          <div
            onMouseEnter={() => setHoverTrigger(true)}
            onMouseLeave={() => setHoverTrigger(false)}
            className="p-8 sm:p-10 bg-surface-ivory text-ink-primary bg-editorial-stone-grid flex flex-col justify-between min-h-[340px]"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-tertiary">
              <span className="inline-flex items-center gap-1.5 text-ink-primary font-semibold">
                <Sun className="w-3.5 h-3.5 text-[#9B4E36]" />
                <span>SUSTRATO 02 // MARFIL EDITORIAL (#F4F1EA)</span>
              </span>
              <span>CONTRASTE 16.8 : 1 (AAA)</span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center gap-6 relative">
              {showConstructionGrid && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
                  <div className="w-56 h-28 border border-dashed border-[#9B4E36]" />
                </div>
              )}
              <NexoraLogo variant="light" size={48} showSubtitle href="" />

              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-border-stone w-full">
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg
                    size={28}
                    color="#090B0F"
                    accentColor="#9B4E36"
                    isHovered={hoverTrigger}
                  />
                  <span className="font-mono text-[10px] text-ink-tertiary">LIGHT LOCKUP</span>
                </div>
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg size={20} color="#090B0F" accentColor="#9B4E36" smallOptical />
                  <span className="font-mono text-[10px] text-ink-tertiary">FAVICON 16PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <NexoraSymbolSvg size={28} color="#090B0F" monochrome />
                  <span className="font-mono text-[10px] text-ink-tertiary">MONO POSITIVE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-ink-tertiary border-t border-border-stone pt-3">
              <span>TINTA: #090B0F (OBSIDIANA)</span>
              <span>KEYSTONE: #9B4E36 (TERRACOTA PROFUNDO)</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scale & Optical Geometry Matrix */}
      <div className="p-6 sm:p-8 bg-[#090B10] border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="font-mono text-xs text-accent uppercase tracking-wider">
            CALIBRACIÓN ÓPTICA &amp; ESCALAS
          </div>
          <h3 className="font-display text-lg font-bold text-text-primary">
            Pórtico Monolítico en Contrafase + Prisma Alvryx
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            Dos pilares en ángulo de 45° definen un canal negativo estructural que alberga el prisma oblicuo central. A tamaños ≤22px se activa automáticamente la variante óptica con canales ampliados.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-wrap items-end justify-between gap-4 p-4 rounded-lg bg-background border border-border">
          {[16, 24, 32, 48, 64].map((px) => (
            <div key={px} className="flex flex-col items-center gap-2">
              <div className="p-2 rounded bg-surface border border-border/70 flex items-center justify-center">
                <NexoraSymbolSvg
                  size={px}
                  color="#F4F2ED"
                  smallOptical={px <= 22}
                  isHovered={hoverTrigger}
                />
              </div>
              <span className="font-mono text-[10px] text-text-tertiary">{px}px</span>
            </div>
          ))}
          <div className="flex flex-col items-end gap-1.5 pl-4 border-l border-border">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
              <Check className="w-3 h-3" /> SVG Puro Vectorial
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-secondary">
              <Check className="w-3 h-3 text-accent" /> Wordmark Kerning Óptico
            </span>
            <NexoraWordmarkSvg height={14} color="#F4F2ED" />
          </div>
        </div>
      </div>
    </div>
  );
}
