'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BRAND_CONCEPTS } from '@/components/brand/BrandConcepts';
import {
  CheckCircle2,
  Download,
  Sun,
  Moon,
} from 'lucide-react';

export default function BrandPage() {
  const [selectedConceptId, setSelectedConceptId] = useState<
    'master' | 'geometric' | 'emblem'
  >('master');
  const [activeSubstrate, setActiveSubstrate] = useState<'dark' | 'light'>('dark');

  const activeConcept =
    BRAND_CONCEPTS.find((c) => c.id === selectedConceptId) || BRAND_CONCEPTS[0];

  const reductionScales = [
    { label: '512 px', size: 112, optical: false, realLabel: 'App Icon / PWA' },
    { label: '128 px', size: 64, optical: false, realLabel: 'Header / Lockup' },
    { label: '64 px', size: 48, optical: false, realLabel: 'Símbolo Maestro' },
    { label: '32 px', size: 32, optical: false, realLabel: 'Navbar / Dock 32px' },
    { label: '24 px', size: 24, optical: true, realLabel: 'Variante Óptica 24px' },
    { label: '16 px', size: 16, optical: true, realLabel: 'Favicon Óptico 16px' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* HERO EDITORIAL: IDENTIDAD CORPORATIVA OFICIAL ALVRYX */}
        <section className="relative w-full border-b border-border bg-[#050811] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border">
            <div className="space-y-6 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface border border-border font-mono text-xs text-blue-400 uppercase tracking-[0.16em]">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>IDENTIDAD CORPORATIVA OFICIAL · ALVRYX TECHNOLOGIES</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-text-primary leading-[1.04]">
                Identidad Visual ALVRYX
              </h1>

              <p className="text-base sm:text-xl text-text-secondary leading-relaxed max-w-3xl">
                Dossier técnico de la identidad corporativa oficial de{' '}
                <strong className="text-text-primary font-semibold">ALVRYX Technologies</strong>. Diseñada como una pieza de ingeniería visual: una A angular y arquitectónica con pliegues en azul eléctrico, un trazo curvo dinámico aerodinámico que simboliza la aceleración tecnológica y el wordmark institucional <code className="font-mono text-xs text-blue-400">Λlvryx</code>.
              </p>

              {/* Substrate Global Switcher */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                <span className="font-mono text-xs uppercase tracking-wider text-text-tertiary">
                  SUSTRATO DE EVALUACIÓN:
                </span>
                <div className="inline-flex p-1 rounded-lg bg-surface border border-border">
                  <button
                    type="button"
                    onClick={() => setActiveSubstrate('dark')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors ${
                      activeSubstrate === 'dark'
                        ? 'bg-[#050811] text-text-primary border border-border font-bold'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 text-blue-400" />
                    <span>Obsidiana Marina (#050811)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSubstrate('light')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors ${
                      activeSubstrate === 'light'
                        ? 'bg-surface-ivory text-ink-primary border border-border-stone font-bold'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-blue-600" />
                    <span>Marfil Puro (#F8FAFC)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONCEPT SELECTION TABS */}
        <section className="w-full border-b border-border bg-[#090E1A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
              {BRAND_CONCEPTS.map((concept) => {
                const isSelected = concept.id === selectedConceptId;
                const ConceptComponent = concept.component;

                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setSelectedConceptId(concept.id)}
                    className={`p-6 sm:p-8 text-left transition-all relative flex flex-col justify-between gap-6 cursor-pointer ${
                      isSelected
                        ? 'bg-surface-elevated/80'
                        : 'hover:bg-surface/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500" />
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className={isSelected ? 'text-blue-400 font-bold' : 'text-text-tertiary'}>
                          {concept.variantLabel}
                        </span>
                        {concept.isApproved && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                            OFICIAL APROBADA
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl font-bold text-text-primary">
                        {concept.name}
                      </h2>

                      <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                        {concept.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="p-3 rounded-lg bg-background border border-border">
                        <ConceptComponent size={40} />
                      </div>
                      <span className="font-mono text-xs text-text-tertiary">
                        {concept.scores.brandFit.toFixed(1)} / 10 Fit
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* DETAILED VIEW OF SELECTED CONCEPT */}
        <section
          className={`w-full py-16 sm:py-24 border-b border-border transition-colors duration-300 ${
            activeSubstrate === 'dark' ? 'bg-[#050811] text-text-primary' : 'bg-surface-ivory text-ink-primary'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x space-y-16 ${
              activeSubstrate === 'dark' ? 'border-border' : 'border-border-stone'
            }`}
          >
            {/* Header del concepto seleccionado */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-border">
              <div className="space-y-3 max-w-3xl">
                <span className="font-mono text-xs uppercase tracking-widest text-blue-500 font-bold">
                  ESPECIFICACIÓN GEOMÉTRICA CANÓNICA
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                  {activeConcept.name}
                </h2>
                <p className="text-base sm:text-lg opacity-80 leading-relaxed">
                  {activeConcept.subtitle}
                </p>
              </div>

              {activeConcept.isApproved && (
                <div className="shrink-0 p-4 rounded-xl bg-surface/80 border border-border flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono">
                    <span className="text-text-primary font-bold block">IDENTIDAD OFICIAL</span>
                    <span className="text-text-secondary">Activa en Header, Hero, Favicon y Docs</span>
                  </div>
                </div>
              )}
            </div>

            {/* Split Composition: Isotipo Monumental + Versiones Positivo/Negativo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Columna Izquierda (7 Cols): Isotipo Principal y Geometría */}
              <div
                className={`lg:col-span-7 p-8 sm:p-14 rounded-2xl border flex flex-col justify-between gap-10 relative overflow-hidden ${
                  activeSubstrate === 'dark'
                    ? 'bg-[#090E1A] border-border'
                    : 'bg-[#FFFFFF] border-border-stone shadow-editorial-light'
                }`}
              >
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage:
                      activeSubstrate === 'dark'
                        ? 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)'
                        : 'linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between font-mono text-xs opacity-70">
                  <span>ESPECIFICACIÓN ORIGINAL</span>
                  <span>ALTA FIDELIDAD VECTORIAL &amp; RASTER</span>
                </div>

                <div className="relative z-10 flex items-center justify-center py-8">
                  <activeConcept.component size={240} />
                </div>

                <div className="relative z-10 space-y-2 pt-6 border-t border-border/50 text-xs font-mono opacity-80 leading-relaxed">
                  <div className="font-bold text-blue-400">FUNDAMENTO GEOMÉTRICO:</div>
                  <p>{activeConcept.geometrySummary}</p>
                </div>
              </div>

              {/* Columna Derecha (5 Cols): Lectura en Positivo / Negativo */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Tarjeta Negativa (Fondo Obsidiana) */}
                <div className="flex-1 p-6 sm:p-8 rounded-2xl bg-[#050811] text-[#F8FAFC] border border-border flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-text-tertiary">
                    <span className="uppercase">APLICACIÓN MODO OSCURO</span>
                    <span>OBSIDIANA MARINA (#050811)</span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <Image
                      src="/brand/alvryx-isotype-original.png"
                      alt="ALVRYX Dark"
                      width={120}
                      height={80}
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                  <div className="font-mono text-[11px] text-text-secondary text-center">
                    Gama: Azul Eléctrico (#0066FF) &amp; Azul Marino (#051433)
                  </div>
                </div>

                {/* Tarjeta Positiva (Fondo Claro) */}
                <div className="flex-1 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] text-[#050811] border border-border-stone flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-ink-tertiary">
                    <span className="uppercase">EMBLEMA CIRCULAR OFICIAL</span>
                    <span>APLICACIONES &amp; DOCKS</span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <Image
                      src="/brand/alvryx-circle-original.png"
                      alt="ALVRYX Circle Emblem"
                      width={96}
                      height={96}
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                  <div className="font-mono text-[11px] text-ink-secondary text-center">
                    Círculo azul marino con silueta blanca canónica
                  </div>
                </div>
              </div>
            </div>

            {/* PRUEBAS DE REDUCCIÓN ÓPTICA Y ESCALABILIDAD (16px a 512px) */}
            <div className="space-y-6 pt-10 border-t border-border">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-blue-500 font-bold">
                  CALIBRACIÓN ÓPTICA Y ESCALAS
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Rendimiento en 16 px, 24 px, 32 px y 512 px
                </h3>
                <p className="text-sm opacity-80 max-w-2xl">
                  Evaluación de contraste y legibilidad en entornos críticos. En tamaños micro (16 px / 24 px) se ensanchan los canales y se mantiene nítido el trazo curvo para asegurar lectura inmediata en pestañas de navegador y accesos directos.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {reductionScales.map((scale) => (
                  <div
                    key={scale.label}
                    className={`p-5 rounded-xl border flex flex-col items-center justify-between gap-4 text-center ${
                      activeSubstrate === 'dark'
                        ? 'bg-surface border-border'
                        : 'bg-surface-stone border-border-stone'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-blue-400">
                      {scale.label}
                    </div>

                    <div className="flex items-center justify-center min-h-[64px]">
                      <activeConcept.component size={scale.size} />
                    </div>

                    <div className="font-mono text-[10px] opacity-70">
                      {scale.realLabel}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MANIFIESTO Y JUSTIFICACIÓN CORPORATIVA */}
            <div
              className={`p-8 sm:p-10 rounded-2xl border space-y-4 ${
                activeSubstrate === 'dark' ? 'bg-[#090E1A] border-border' : 'bg-surface-alabaster border-border-stone'
              }`}
            >
              <h4 className="font-display text-xl font-bold">
                Arquitectura de Marca: ALVRYX como Empresa Tecnológica Matriz
              </h4>
              <p className="text-sm sm:text-base opacity-85 leading-relaxed">
                {activeConcept.conceptualCore}
              </p>
              <p className="text-xs font-mono text-blue-400">
                {activeConcept.opticalStrengths}
              </p>
            </div>
          </div>
        </section>

        {/* REPOSITORIO DE ASSETS VECTORIALES Y RASTER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-x border-border space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-500 font-bold">
              ACTIVOS OFICIALES DISPONIBLES
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Descargas Vectoriales y Raster de Alta Fidelidad
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 font-mono text-xs">
            <a
              href="/brand/alvryx-symbol.svg"
              download="alvryx-symbol.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-blue-400 font-bold block mb-1">ISOTIPO SVG</span>
                <span className="text-text-secondary text-[11px]">
                  Vector canónico con gradiente
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-blue-400">
                <Download className="w-4 h-4" />
                <span>Descargar SVG</span>
              </div>
            </a>

            <a
              href="/brand/alvryx-logo-horizontal.svg"
              download="alvryx-logo-horizontal.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-blue-400 font-bold block mb-1">LOCKUP HORIZONTAL</span>
                <span className="text-text-secondary text-[11px]">
                  Isotipo + Wordmark para cabeceras
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-blue-400">
                <Download className="w-4 h-4" />
                <span>Descargar Lockup</span>
              </div>
            </a>

            <a
              href="/brand/alvryx-app-icon-512.svg"
              download="alvryx-app-icon-512.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-blue-400 font-bold block mb-1">APP ICON (512×512)</span>
                <span className="text-text-secondary text-[11px]">
                  Emblema circular para PWA / Dock
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-blue-400">
                <Download className="w-4 h-4" />
                <span>Descargar 512px</span>
              </div>
            </a>

            <a
              href="/brand/alvryx-favicon-32.svg"
              download="alvryx-favicon-32.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-blue-400 font-bold block mb-1">FAVICON 32×32 PX</span>
                <span className="text-text-secondary text-[11px]">
                  Optimizado para pestañas
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-blue-400">
                <Download className="w-4 h-4" />
                <span>Descargar 32px</span>
              </div>
            </a>

            <a
              href="/brand/alvryx-logo-original.png"
              download="alvryx-logo-original.png"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-blue-400 font-bold block mb-1">PNG TRANSPARENTE</span>
                <span className="text-text-secondary text-[11px]">
                  Recorte canónico de alta fidelidad
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-blue-400">
                <Download className="w-4 h-4" />
                <span>Descargar PNG</span>
              </div>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
