'use client';

import React, { useState } from 'react';
import { AlvryxLogo, AlvryxSymbolSvg, AlvryxWordmarkSvg } from '@/components/brand/AlvryxLogo';
import { Eye, Grid, Sun, Moon, Check } from 'lucide-react';

/**
 * Interactive Brand Identity Specification Sheet for ALVRYX Technologies.
 * Demonstrates the canonical ALVRYX brand architecture across
 * deep midnight navy (#050811) and architectural ivory (#F4F1EA) substrates,
 * optical scaling (16px, 24px, 32px to 64px), circular emblem and vector wordmarks.
 */
export function BrandIdentitySheet() {
  const [showConstructionGrid, setShowConstructionGrid] = useState(true);
  const [activeSubstrate, setActiveSubstrate] = useState<'dual' | 'dark' | 'light'>('dual');
  const [, setHoverTrigger] = useState(false);

  return (
    <div className="rounded-xl border border-border overflow-hidden surface-depth-dark">
      {/* Top Toolbar */}
      <div className="px-6 py-4 border-b border-border bg-[#07090D] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-text-primary font-semibold">
            IDENTIDAD CORPORATIVA OFICIAL · ALVRYX TECHNOLOGIES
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
            <span>Retícula de Proporción</span>
          </button>

          <button
            type="button"
            onClick={() => setHoverTrigger((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs bg-surface text-text-secondary border border-border hover:text-text-primary transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>Simular Interacción</span>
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
        {/* SUBSTRATE 01: Deep Midnight Navy (#050811) */}
        {(activeSubstrate === 'dual' || activeSubstrate === 'dark') && (
          <div
            onMouseEnter={() => setHoverTrigger(true)}
            onMouseLeave={() => setHoverTrigger(false)}
            className="p-8 sm:p-10 bg-[#050811] bg-architectural-grid flex flex-col justify-between min-h-[340px]"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary">
              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                <Moon className="w-3.5 h-3.5 text-accent" />
                <span>SUSTRATO 01 · MIDNIGHT NAVY (#050811)</span>
              </span>
              <span>CONTRASTE 18.2 : 1 (AAA)</span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center gap-6 relative">
              {showConstructionGrid && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                  <div className="w-56 h-28 border border-dashed border-accent/60" />
                </div>
              )}
              <AlvryxLogo variant="horizontal" size={48} showSubtitle href="" />

              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-border/70 w-full">
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={32} />
                  <span className="font-mono text-[10px] text-text-tertiary">ISOTIPO 32PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={24} />
                  <span className="font-mono text-[10px] text-text-tertiary">ISOTIPO 24PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={32} isCircle />
                  <span className="font-mono text-[10px] text-text-tertiary">EMBLEMA CIRCULAR</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={28} monochrome />
                  <span className="font-mono text-[10px] text-text-tertiary">APP EMBLEMA</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary border-t border-border pt-3">
              <span>COLOR PRIMARIO: #0066FF (AZUL ELÉCTRICO)</span>
              <span>BASE CORPORATIVA: #050811 (MIDNIGHT NAVY)</span>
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
                <Sun className="w-3.5 h-3.5 text-blue-600" />
                <span>SUSTRATO 02 · MARFIL EDITORIAL (#F4F1EA)</span>
              </span>
              <span>CONTRASTE 16.8 : 1 (AAA)</span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center gap-6 relative">
              {showConstructionGrid && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
                  <div className="w-56 h-28 border border-dashed border-blue-500/50" />
                </div>
              )}
              <AlvryxLogo variant="light" size={48} showSubtitle href="" />

              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-border-stone w-full">
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={32} />
                  <span className="font-mono text-[10px] text-ink-tertiary">LIGHT 32PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={24} />
                  <span className="font-mono text-[10px] text-ink-tertiary">OPTICAL 24PX</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxSymbolSvg size={32} isCircle />
                  <span className="font-mono text-[10px] text-ink-tertiary">EMBLEMA</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlvryxWordmarkSvg height={16} color="#080E1A" />
                  <span className="font-mono text-[10px] text-ink-tertiary">WORDMARK</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-ink-tertiary border-t border-border-stone pt-3">
              <span>TINTA: #080E1A (DEEP SLATE)</span>
              <span>ACENTO: #0066FF (AZUL CORPORATIVO)</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scale & Optical Geometry Matrix */}
      <div className="p-6 sm:p-8 bg-[#090B10] border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="font-mono text-xs text-accent uppercase tracking-wider">
            SISTEMA VECTORIAL Y RASTER CANÓNICO · ALVRYX
          </div>
          <h3 className="font-display text-lg font-bold text-text-primary">
            A Arquitectónica con Trazo Dinámico Aerodinámico
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            Estructura monolítica angular con pliegue superior en claroscuro azul eléctrico y trazo curvo dinámico (swoosh) que simboliza movimiento perpetuo, continuidad e ingeniería aeroespacial.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-wrap items-end justify-between gap-4 p-4 rounded-lg bg-background border border-border">
          {[16, 24, 32, 48, 64].map((px) => (
            <div key={px} className="flex flex-col items-center gap-2">
              <div className="p-2 rounded bg-surface border border-border/70 flex items-center justify-center">
                <AlvryxSymbolSvg size={px} />
              </div>
              <span className="font-mono text-[10px] text-text-tertiary">{px}px</span>
            </div>
          ))}
          <div className="flex flex-col items-end gap-1.5 pl-4 border-l border-border">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
              <Check className="w-3 h-3" /> Fiel al Original Canónico
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-secondary">
              <Check className="w-3 h-3 text-accent" /> Wordmark Kerning Óptico
            </span>
            <AlvryxWordmarkSvg height={14} color="#F8FAFC" />
          </div>
        </div>
      </div>
    </div>
  );
}
