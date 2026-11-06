'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PROJECTS_CATALOG } from '@/data/ecosystemData';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import {
  Sliders,
  Activity,
  RotateCcw,
  ArrowRight,
  Copy,
  Check,
  Compass,
} from 'lucide-react';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [stiffness, setStiffness] = useState<number>(320);
  const [damping, setDamping] = useState<number>(35);
  const [mass, setMass] = useState<number>(1.0);
  const [impulseTarget, setImpulseTarget] = useState<number>(0);
  const [copiedConfig, setCopiedConfig] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'Todos los Proyectos', badge: PROJECTS_CATALOG.length },
    {
      id: 'Design Engineering',
      label: 'Design Engineering',
      badge: PROJECTS_CATALOG.filter((p) => p.category === 'Design Engineering').length,
    },
    {
      id: 'Typography & Layout',
      label: 'Tipografía & Layout',
      badge: PROJECTS_CATALOG.filter((p) => p.category === 'Typography & Layout').length,
    },
    {
      id: 'Computational Geometry',
      label: 'Física & Geometría',
      badge: PROJECTS_CATALOG.filter((p) => p.category === 'Computational Geometry').length,
    },
    {
      id: 'Geometric Identity & SVG',
      label: 'Identidad & SVG',
      badge: PROJECTS_CATALOG.filter((p) => p.category === 'Geometric Identity & SVG').length,
    },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS_CATALOG
      : PROJECTS_CATALOG.filter((p) => p.category === selectedCategory);

  const zeta = damping / (2 * Math.sqrt(mass * stiffness));
  const regimeLabel =
    zeta < 0.85
      ? 'Subamortiguado (Overshoot)'
      : zeta <= 1.15
      ? 'Críticamente Amortiguado (Óptimo UI)'
      : 'Sobreamortiguado (Lento)';

  const triggerImpulse = () => {
    setImpulseTarget((prev) => (prev === 0 ? 150 : 0));
  };

  const resetSpring = () => {
    setStiffness(320);
    setDamping(35);
    setMass(1.0);
    setImpulseTarget(0);
  };

  const exportSnippet = `// ALVRYX DTCG Kinetic Token Specification
export const ALVRYX_SPRING_TOKEN = {
  type: "spring",
  stiffness: ${stiffness},
  damping: ${damping},
  mass: ${mass.toFixed(1)},
  dampingRatioZeta: ${zeta.toFixed(3)}, // ${regimeLabel}
} as const;`;

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(exportSnippet);
    setCopiedConfig(true);
    setTimeout(() => setCopiedConfig(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECTION 1 (OBSIDIAN): EDITORIAL PROJECTS CATALOG */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>PROJECTS · INVESTIGACIÓN Y DESARROLLOS DE ALVRYX</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Catálogo de Proyectos e Investigación Aplicada
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Espacio dedicado a los desarrollos experimentales, laboratorios matemáticos y sistemas de ingeniería creados por <strong className="text-text-primary">ALVRYX</strong>. Cada proyecto dispone de una página individual con contexto, metodología y resultados verificables.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="py-8 flex flex-wrap items-center justify-between gap-4 border-b border-border">
            <Tabs
              tabs={categories}
              activeId={selectedCategory}
              onChange={setSelectedCategory}
            />
            <span className="font-mono text-xs text-text-tertiary">
              MOSTRANDO {filteredProjects.length} DE {PROJECTS_CATALOG.length} PROYECTOS
            </span>
          </div>

          {/* Editorial Catalog with Varied Hierarchy (Lead Feature + Structured Entries) */}
          <div className="space-y-8 py-10">
            {filteredProjects.map((project, index) => {
              const isLead = index === 0 && selectedCategory === 'all';
              return (
                <SpotlightCard
                  key={project.id}
                  id={project.slug}
                  as="article"
                  className={`rounded-xl border ${
                    isLead ? 'border-accent/50 bg-[#0B0E15]' : 'border-border surface-depth-dark'
                  } p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
                >
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-accent font-bold">PROYECTO 0{index + 1}</span>
                      <span className="text-text-tertiary">·</span>
                      <span className="text-text-secondary">{project.category}</span>
                      <Badge variant={project.status === 'Active' ? 'emerald' : 'amber'}>
                        {project.status}
                      </Badge>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                      <Link href={`/projects/${project.slug}`} className="hover:underline">
                        {project.title}
                      </Link>
                    </h2>

                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                      {project.summary}
                    </p>

                    <p className="text-xs sm:text-sm text-text-tertiary leading-relaxed">
                      {project.details}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-background border border-border font-mono text-xs text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-between gap-5 p-5 rounded-lg bg-background border border-border">
                    <div className="space-y-3">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary border-b border-border pb-2">
                        PARÁMETROS VERIFICABLES
                      </div>
                      <div className="grid grid-cols-1 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="flex items-center justify-between font-mono text-xs"
                          >
                            <span className="text-text-secondary">{m.label}:</span>
                            <span className="text-text-primary font-bold">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border flex flex-col gap-2.5">
                      <Link href={`/projects/${project.slug}`} className="w-full">
                        <Button
                          variant="primary"
                          size="sm"
                          className="w-full justify-between"
                          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          Explorar Proyecto Individual
                        </Button>
                      </Link>
                      {project.relatedProductSlug && (
                        <Link
                          href={`/products/${project.relatedProductSlug}`}
                          className="inline-flex items-center justify-between px-2 py-1 font-mono text-[11px] text-text-secondary hover:text-accent transition-colors"
                        >
                          <span>Ver Producto Relacionado</span>
                          <span>→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* SANDBOX 01: Spring-Mass-Damper Kinematics */}
          <section
            id="spring-sandbox"
            className="my-8 rounded-xl border border-border surface-depth-dark overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-domain-coldgas uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>BANCO DE PRUEBAS 01 · ARC TOKEN STUDIO</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  Calibrador de Amortiguamiento Crítico (ζ = c / 2√mk)
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={resetSpring}
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                >
                  Restaurar ζ ≈ 0.98
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={triggerImpulse}
                  leftIcon={<Activity className="w-3.5 h-3.5" />}
                >
                  Disparar Impulso Cinético
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <label htmlFor="stiffness-range" className="text-text-secondary">
                      RIGIDEZ DEL RESORTE (k / stiffness)
                    </label>
                    <span className="text-domain-coldgas font-bold">{stiffness} N/m</span>
                  </div>
                  <input
                    id="stiffness-range"
                    type="range"
                    min={100}
                    max={600}
                    step={10}
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] bg-background h-1.5 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <label htmlFor="damping-range" className="text-text-secondary">
                      FRICCIÓN VISCOSA (c / damping)
                    </label>
                    <span className="text-domain-coldgas font-bold">{damping} Ns/m</span>
                  </div>
                  <input
                    id="damping-range"
                    type="range"
                    min={8}
                    max={70}
                    step={1}
                    value={damping}
                    onChange={(e) => setDamping(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] bg-background h-1.5 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <label htmlFor="mass-range" className="text-text-secondary">
                      MASA INERCIAL (m / mass)
                    </label>
                    <span className="text-domain-coldgas font-bold">{mass.toFixed(1)} kg</span>
                  </div>
                  <input
                    id="mass-range"
                    type="range"
                    min={0.4}
                    max={2.5}
                    step={0.1}
                    value={mass}
                    onChange={(e) => setMass(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] bg-background h-1.5 cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-lg bg-background border border-border font-mono text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-text-tertiary">RELACIÓN ζ (ZETA):</span>
                    <span className="text-text-primary font-bold">{zeta.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-tertiary">RÉGIMEN FÍSICO:</span>
                    <span className="text-emerald-400">{regimeLabel}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#07090E] flex flex-col justify-between space-y-6">
                <div className="p-6 rounded-lg bg-background border border-border space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary">
                    <span>PISTA DE DESPLAZAMIENTO (HAZ CLIC PARA CONMUTAR)</span>
                    <span className="text-domain-coldgas">Δx = {impulseTarget}px</span>
                  </div>

                  <div
                    onClick={triggerImpulse}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        triggerImpulse();
                      }
                    }}
                    aria-label="Alternar posición del bloque de prueba"
                    className="relative h-24 rounded-lg bg-surface border border-border flex items-center px-8 cursor-pointer overflow-hidden"
                  >
                    <div className="absolute inset-x-8 top-1/2 h-[1px] bg-border" />
                    <motion.div
                      animate={{ x: impulseTarget }}
                      transition={{
                        type: 'spring',
                        stiffness,
                        damping,
                        mass,
                      }}
                      className="relative z-10 w-16 h-14 rounded-md bg-surface-ivory text-[#08080B] flex flex-col items-center justify-center font-mono text-[10px] font-bold select-none shadow-md"
                    >
                      <span>NEX</span>
                      <span>ζ={zeta.toFixed(2)}</span>
                    </motion.div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-text-tertiary uppercase">
                      ESPECIFICACIÓN EXPORTABLE DE TOKEN
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-border hover:border-border-bright text-xs font-mono text-text-primary transition-colors cursor-pointer"
                    >
                      {copiedConfig ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-text-tertiary" />
                          <span>Copiar Token TS</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 rounded-lg bg-background border border-border font-mono text-xs text-text-secondary overflow-x-auto">
                    <code>{exportSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SECTION 2 (ARCHITECTURAL IVORY #F4F1EA): PRETEXT USERLAND TYPOGRAPHY ENGINE */}
        <section
          id="pretext-lab"
          className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  <span>BANCO DE PRUEBAS 02 · MOTOR TIPOGRÁFICO PRETEXT</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
                  Medición de Glifos en Espacio de Usuario y Flujo sin Reflow DOM
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Los anchos de cada palabra se miden una sola vez en Canvas 2D y los saltos de línea se recalculan aritméticamente al desplazar el núcleo de exclusión.
                </p>
              </div>
              <Link href="/projects/pretext-userland-layout">
                <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Ver Página del Proyecto
                </Button>
              </Link>
            </div>

            <PretextEditorialEngine />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
