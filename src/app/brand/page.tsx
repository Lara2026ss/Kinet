'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import {
  BRAND_CONCEPTS,
  BrandConceptDefinition,
} from '@/components/brand/BrandConcepts';
import {
  NexoraSymbolSvg,
  NexoraWordmarkSvg,
} from '@/components/brand/NexoraLogo';
import {
  CheckCircle2,
  Download,
  Eye,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  Compass,
} from 'lucide-react';

export default function BrandPage() {
  const [selectedConceptId, setSelectedConceptId] = useState<'aperture' | 'dihedral' | 'continuous'>('aperture');
  const [activeSubstrate, setActiveSubstrate] = useState<'dark' | 'light'>('dark');
  const [isAnimationPlaying, setIsAnimationPlaying] = useState<boolean>(false);
  const [animKey, setAnimKey] = useState<number>(0);

  const activeConcept = BRAND_CONCEPTS.find((c) => c.id === selectedConceptId) || BRAND_CONCEPTS[0];

  const handlePlayAnimation = () => {
    setIsAnimationPlaying(true);
    setAnimKey((prev) => prev + 1);
  };

  const handleSkipAnimation = () => {
    setIsAnimationPlaying(false);
  };

  const reductionScales = [
    { label: '512 px', size: 120, optical: false, realLabel: 'App Icon / Cartel' },
    { label: '128 px', size: 64, optical: false, realLabel: 'Header / Lockup' },
    { label: '64 px', size: 48, optical: false, realLabel: 'Navbar Desktop' },
    { label: '32 px', size: 32, optical: false, realLabel: 'Dock / Barra' },
    { label: '22 px', size: 22, optical: true, realLabel: 'Navbar Mobile' },
    { label: '16 px', size: 16, optical: true, realLabel: 'Favicon / Pestaña' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#08090B] text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* HERO EDITORIAL: PRESENTACIÓN DE LA IDENTIDAD */}
        <section className="relative w-full border-b border-border bg-[#08090B] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border">
            <div className="space-y-6 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface border border-border font-mono text-xs text-text-secondary uppercase tracking-[0.16em]">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>NEXORA // IDENTIDAD VISUAL &amp; SISTEMA DE MARCA</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-text-primary leading-[1.04]">
                Arquitectura del Isotipo N×A
              </h1>

              <p className="text-base sm:text-xl text-text-secondary leading-relaxed max-w-3xl">
                Tres exploraciones geométricas independientes para representar la convergencia entre{' '}
                <strong className="text-text-primary font-semibold">NEXORA</strong> y{' '}
                <strong className="text-text-primary font-semibold">Alvryx</strong>. Cada propuesta fue construida sobre una retícula matemática de 64×64 unidades con variante óptica dedicada para tamaños inferiores a 22px.
              </p>

              {/* Substrate Global Switcher */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                <span className="font-mono text-xs uppercase tracking-wider text-text-tertiary">
                  FONDO DE EVALUACIÓN:
                </span>
                <div className="inline-flex p-1 rounded-lg bg-surface border border-border">
                  <button
                    type="button"
                    onClick={() => setActiveSubstrate('dark')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors ${
                      activeSubstrate === 'dark'
                        ? 'bg-[#08090B] text-text-primary border border-border font-bold'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 text-accent" />
                    <span>Obsidiana (#08090B)</span>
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
                    <Sun className="w-3.5 h-3.5 text-[#9B4E36]" />
                    <span>Marfil (#F4F1EA)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONCEPT SELECTION TABS (STUDIO EDITORIAL STYLE) */}
        <section className="w-full border-b border-border bg-[#0B0D12]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
              {BRAND_CONCEPTS.map((concept, index) => {
                const isSelected = concept.id === selectedConceptId;
                const ConceptComponent = concept.component;

                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setSelectedConceptId(concept.id)}
                    className={`p-6 sm:p-8 text-left transition-all relative flex flex-col justify-between gap-6 ${
                      isSelected
                        ? 'bg-surface-elevated/80'
                        : 'hover:bg-surface/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className={isSelected ? 'text-accent font-bold' : 'text-text-tertiary'}>
                          0{index + 1} // PROPUESTA
                        </span>
                        {concept.id === 'aperture' && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                            SELECCIONADO
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl font-bold text-text-primary">
                        {concept.name.replace(/Concepto 0\d: /, '')}
                      </h2>

                      <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                        {concept.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="p-3 rounded-lg bg-background border border-border">
                        <ConceptComponent size={36} color="#F4F2ED" />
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
            activeSubstrate === 'dark' ? 'bg-[#08090B] text-text-primary' : 'bg-surface-ivory text-ink-primary'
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
                <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                  ESPECIFICACIÓN FORMAL
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                  {activeConcept.name}
                </h2>
                <p className="text-base sm:text-lg opacity-80 leading-relaxed">
                  {activeConcept.subtitle}
                </p>
              </div>

              {activeConcept.id === 'aperture' && (
                <div className="shrink-0 p-4 rounded-xl bg-surface/80 border border-border flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono">
                    <span className="text-text-primary font-bold block">CONCEPTO ADOPTADO</span>
                    <span className="text-text-secondary">Elegido como identidad de NEXORA</span>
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
                    ? 'bg-[#0B0D12] border-border'
                    : 'bg-[#FAF8F4] border-border-stone shadow-editorial-light'
                }`}
              >
                {/* Cuadrícula sutil de fondo */}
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
                  <span>RETÍCULA 64×64</span>
                  <span>ESCALABILIDAD VECTORIAL PURA</span>
                </div>

                <div className="relative z-10 flex items-center justify-center py-8">
                  <activeConcept.component
                    size={220}
                    color={activeSubstrate === 'dark' ? '#F4F2ED' : '#08090B'}
                    accentColor="#C86D51"
                    animated
                  />
                </div>

                <div className="relative z-10 space-y-2 pt-6 border-t border-border/50 text-xs font-mono opacity-80 leading-relaxed">
                  <div className="font-bold text-accent">FUNDAMENTO GEOMÉTRICO:</div>
                  <p>{activeConcept.geometrySummary}</p>
                </div>
              </div>

              {/* Columna Derecha (5 Cols): Lectura en Positivo / Negativo */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Tarjeta Negativa (Fondo Obsidiana) */}
                <div className="flex-1 p-6 sm:p-8 rounded-2xl bg-[#08090B] text-[#F4F2ED] border border-border flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-text-tertiary">
                    <span className="uppercase">VERSIÓN NEGATIVA</span>
                    <span>SUSTRATO OBSIDIANA</span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <activeConcept.component size={96} color="#F4F2ED" accentColor="#C86D51" />
                  </div>
                  <div className="font-mono text-[11px] text-text-secondary text-center">
                    Cuerpo: #F4F2ED · Keystone: #C86D51
                  </div>
                </div>

                {/* Tarjeta Positiva (Fondo Marfil) */}
                <div className="flex-1 p-6 sm:p-8 rounded-2xl bg-[#F4F1EA] text-[#090B0F] border border-border-stone flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-ink-tertiary">
                    <span className="uppercase">VERSIÓN POSITIVA</span>
                    <span>SUSTRATO MARFIL</span>
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <activeConcept.component size={96} color="#090B0F" accentColor="#9B4E36" />
                  </div>
                  <div className="font-mono text-[11px] text-ink-secondary text-center">
                    Cuerpo: #090B0F · Keystone: #9B4E36
                  </div>
                </div>
              </div>
            </div>

            {/* PRUEBAS DE REDUCCIÓN ÓPTICA Y ESCALABILIDAD (16px a 512px) */}
            <div className="space-y-6 pt-10 border-t border-border">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                  PRUEBA DE RESOLUCIÓN &amp; ESCALA
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Comportamiento Óptico en Tamaños Críticos
                </h3>
                <p className="text-sm opacity-80 max-w-2xl">
                  Evaluación de contraste y apertura en tamaños estándar de interfaz. A 22px o inferior se activa la variante óptica con vano ensanchado y pilar reforzado para evitar el empaste de subpíxeles.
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
                    <div className="font-mono text-xs font-bold text-accent">
                      {scale.label}
                    </div>

                    <div className="flex items-center justify-center min-h-[64px]">
                      <activeConcept.component
                        size={scale.size}
                        smallOptical={scale.optical}
                        color={activeSubstrate === 'dark' ? '#F4F2ED' : '#08090B'}
                        accentColor="#C86D51"
                      />
                    </div>

                    <div className="font-mono text-[10px] opacity-70">
                      {scale.realLabel}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RAZONAMIENTO CONCEPTUAL DEL SÍMBOLO */}
            <div
              className={`p-8 sm:p-10 rounded-2xl border space-y-4 ${
                activeSubstrate === 'dark' ? 'bg-[#0B0D12] border-border' : 'bg-surface-alabaster border-border-stone'
              }`}
            >
              <h4 className="font-display text-xl font-bold">
                Razonamiento de Diseño y Arquitectura de Marca
              </h4>
              <p className="text-sm sm:text-base opacity-85 leading-relaxed">
                {activeConcept.conceptualCore}
              </p>
              <p className="text-xs font-mono text-accent">
                {activeConcept.opticalStrengths}
              </p>
            </div>
          </div>
        </section>

        {/* COMPARATIVA DE EVALUACIÓN Y JUSTIFICACIÓN DEL CONCEPTO ELEGIDO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border space-y-16">
          <div className="space-y-4 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
              DICTAMEN DE DIRECCIÓN DE ARTE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
              Comparativa Técnica y Selección Definitiva
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Para garantizar que el isotipo perdure y responda a las exigencias de un ecosistema tecnológico, se auditaron las tres propuestas según cuatro vectores objetivos de calidad:
            </p>
          </div>

          {/* Matriz Comparativa */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border border-border rounded-xl overflow-hidden">
              <thead className="bg-[#0B0D12] text-text-secondary border-b border-border">
                <tr>
                  <th className="p-4 sm:p-5 uppercase">Criterio de Evaluación</th>
                  <th className="p-4 sm:p-5 uppercase text-accent">01. Architectural Aperture</th>
                  <th className="p-4 sm:p-5 uppercase">02. Nexus Dihedral</th>
                  <th className="p-4 sm:p-5 uppercase">03. Continuous Ribbon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-text-primary">
                    Legibilidad a 16px (Favicon)
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">
                    9.8 / 10 · Vano nítido sin empaste
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    8.8 / 10 · Ranuras complejas
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    8.9 / 10 · Hueco interior reducido
                  </td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-text-primary">
                    Singularidad Formal (Anti-cliché)
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">
                    9.6 / 10 · Silueta monolítica propia
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    9.2 / 10 · Fuerte pero técnico
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    8.7 / 10 · Familiar en identidades SaaS
                  </td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-text-primary">
                    Equilibrio Estructural y Tensión
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">
                    9.7 / 10 · Gravedad y pasador keystone
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    9.0 / 10 · Dinamismo diedro
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    9.1 / 10 · Bucle cerrado uniforme
                  </td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-text-primary">
                    Idoneidad con NEXORA &amp; Alvryx
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">
                    9.9 / 10 · Dualidad N y A en negativo
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    9.1 / 10 · Enfoque puramente hardware
                  </td>
                  <td className="p-4 sm:p-5 text-text-secondary">
                    8.9 / 10 · Enfoque de servicios
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Justificación de la Elección */}
          <div className="p-8 sm:p-12 rounded-2xl bg-surface-elevated border border-accent/40 space-y-6 shadow-architectural">
            <div className="flex items-center gap-3 font-mono text-xs text-accent font-bold uppercase tracking-wider">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <span>DICTAMEN: CONCEPTO 01 SELECCIONADO</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Por qué Architectural Aperture es la Identidad Definitiva
            </h3>

            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              <p>
                <strong className="text-text-primary">1. Resolución simultánea de N y A:</strong> A diferencia de fórmulas literales donde se dibuja una letra dentro de otra, el Concepto 01 resuelve las dos entidades en una sola estructura: las columnas verticales forman los límites de la <span className="text-text-primary font-semibold">N</span>, mientras que el vano angular central traza la silueta de acceso piramidal de la <span className="text-text-primary font-semibold">A</span> de Alvryx.
              </p>
              <p>
                <strong className="text-text-primary">2. Ausencia de clichés artificiales:</strong> Rechaza hexágonos, órbitas atómicas, círculos concéntricos o gradientes decorativos. Su reconocimiento radica en el corte geométrico de 45° y el espacio negativo, no en efectos cosméticos.
              </p>
              <p>
                <strong className="text-text-primary">3. Rendimiento en miniatura:</strong> Gracias a su variante óptica con canales de 4.5px, el isotipo funciona limpiamente en 16×16px (favicon de navegador) sin cerrarse ni convertirse en una mancha sólida, conservando el pasador de cobre perceptible a cualquier resolución.
              </p>
            </div>
          </div>
        </section>

        {/* DEMO DE ANIMACIÓN DE ENTRADA (1.4 SEGUNDOS) */}
        <section className="w-full border-t border-border bg-[#07090D] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-border space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                  SISTEMA CINEMÁTICO DE ENTRADA
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
                  Animación de Ensamblaje (~1.4s)
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Movimiento no bloqueante: traslación en contrafase de los dos monolitos (0.6s), inserción del pasador keystone con resorte crítico (0.5s) y fijación sin oscilaciones ni neones.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  onClick={handlePlayAnimation}
                  leftIcon={<Play className="w-4 h-4" />}
                >
                  Probar Animación (1.4s)
                </Button>
                {isAnimationPlaying && (
                  <Button
                    variant="outline"
                    onClick={handleSkipAnimation}
                    leftIcon={<RotateCcw className="w-4 h-4" />}
                  >
                    Detener / Saltar
                  </Button>
                )}
              </div>
            </div>

            {/* Escenario de Simulación de Animación */}
            <div className="p-12 sm:p-20 rounded-2xl bg-[#050608] border border-border flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(244,242,237,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,237,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              <div key={animKey} className="relative z-10 flex flex-col items-center gap-6">
                <NexoraSymbolSvg size={110} color="#F4F2ED" animated={isAnimationPlaying} />
                <div className="flex flex-col items-center">
                  <NexoraWordmarkSvg height={28} color="#F4F2ED" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-text-secondary mt-2">
                    ARQUITECTURA DE SOFTWARE · BY ALVRYX
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 right-6 font-mono text-[11px] text-text-tertiary">
                Duración: 1.4s · Easing: [0.16, 1, 0.3, 1] · Respeto a prefers-reduced-motion
              </div>
            </div>
          </div>
        </section>

        {/* REPOSITORIO DE ASSETS VECTORIALES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-x border-border space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
              ASSETS LISTOS PARA PRODUCCIÓN
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Descargas y Recursos de Marca
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <a
              href="/brand/concepts/concept-01-architectural-aperture.svg"
              download="nexora-isotipo-master.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-accent font-bold block mb-1">ISOTIPO MASTER (64×64)</span>
                <span className="text-text-secondary text-[11px]">
                  SVG compuesto con fill-rule="evenodd"
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-accent">
                <Download className="w-4 h-4" />
                <span>Descargar SVG</span>
              </div>
            </a>

            <a
              href="/brand/concepts/concept-01-aperture-optical.svg"
              download="nexora-favicon-16.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-accent font-bold block mb-1">VARIANTE ÓPTICA (≤22px)</span>
                <span className="text-text-secondary text-[11px]">
                  Favicon de 16px con vanos de 4.5px
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-accent">
                <Download className="w-4 h-4" />
                <span>Descargar SVG</span>
              </div>
            </a>

            <a
              href="/brand/nexora-wordmark.svg"
              download="nexora-wordmark.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-accent font-bold block mb-1">WORDMARK VECTORIAL</span>
                <span className="text-text-secondary text-[11px]">
                  Tipografía Display con tracking calibrado
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-accent">
                <Download className="w-4 h-4" />
                <span>Descargar SVG</span>
              </div>
            </a>

            <a
              href="/brand/nexora-app-icon-512.svg"
              download="nexora-app-icon-512.svg"
              className="p-5 rounded-xl bg-surface hover:bg-surface-elevated border border-border hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 group"
            >
              <div>
                <span className="text-accent font-bold block mb-1">APP ICON (512×512)</span>
                <span className="text-text-secondary text-[11px]">
                  Icono de aplicación PWA / Manifest
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-text-primary font-semibold group-hover:text-accent">
                <Download className="w-4 h-4" />
                <span>Descargar SVG</span>
              </div>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
