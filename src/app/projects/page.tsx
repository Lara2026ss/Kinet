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
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import {
  Sliders,
  Activity,
  RotateCcw,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';

export default function ProjectsPage() {
  const [stiffness, setStiffness] = useState<number>(320);
  const [damping, setDamping] = useState<number>(35);
  const [mass, setMass] = useState<number>(1.0);
  const [impulseTarget, setImpulseTarget] = useState<number>(0);
  const [copiedConfig, setCopiedConfig] = useState<boolean>(false);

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

  const exportSnippet = `// NEXORA DTCG Kinetic Token Specification
export const NEXORA_SPRING_TOKEN = {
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
        {/* SECTION 1 (OBSIDIAN): HEADER & SPRING KINEMATICS SANDBOX */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-12 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-surface-ivory" />
              <span>02 // LABORATORIO DE INVESTIGACIÓN Y DESARROLLO</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Física Computacional, Tipografía Pretext y Sistemas Vectoriales
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Espacio de experimentación técnica de <strong className="text-text-primary">Alvryx</strong>: composición tipográfica dinámica sin reflow DOM, osciladores armónicos amortiguados a 120Hz y geometría SVG en espacio negativo.
            </p>
          </div>

          {/* SANDBOX 01: Spring-Mass-Damper Kinematics */}
          <section id="arc-token-studio" className="my-12 rounded-xl border border-border surface-depth-dark overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-domain-coldgas uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>SANDBOX 01 // ARC TOKEN STUDIO &amp; SPRING KINEMATICS</span>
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
                      className="relative z-10 w-16 h-14 rounded-md bg-surface-ivory text-[#050608] flex flex-col items-center justify-center font-mono text-[10px] font-bold select-none shadow-md"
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
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-border hover:border-border-bright text-xs font-mono text-text-primary transition-colors"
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
        <section id="pretext-lab" className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-10">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                <Activity className="w-3.5 h-3.5 text-accent" />
                <span>SANDBOX 02 // MOTOR TIPOGRÁFICO PRETEXT (ZERO DOM REFLOW)</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
                Medición de Glifos en Espacio de Usuario y Flujo Alrededor de Obstáculos
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Demostración funcional inspirada en <code className="font-mono text-xs px-1.5 py-0.5 bg-surface-stone rounded">chenglou/pretext</code>: los anchos de cada palabra se miden una sola vez en Canvas 2D y los saltos de línea se recalculan aritméticamente al mover el núcleo de exclusión.
              </p>
            </div>

            <PretextEditorialEngine />
          </div>
        </section>

        {/* SECTION 3 (OBSIDIAN): RESEARCH CATALOG */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
            Registro de Proyectos e Investigación Aplicada
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {PROJECTS_CATALOG.map((project, index) => (
              <SpotlightCard
                key={project.id}
                id={project.slug}
                as="article"
                className="p-6 sm:p-9 rounded-xl border border-border surface-depth-dark grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-accent font-bold">PROYECTO 0{index + 1}</span>
                    <span className="text-text-tertiary">·</span>
                    <span className="text-text-secondary">{project.category}</span>
                    <Badge variant="neutral">{project.status}</Badge>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-text-primary">
                    {project.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed">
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

                <div className="lg:col-span-4 flex flex-col justify-between gap-4 p-5 rounded-lg bg-background border border-border">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary border-b border-border pb-2">
                    MÉTRICAS VERIFICADAS
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="flex items-center justify-between font-mono text-xs">
                        <span className="text-text-secondary">{m.label}:</span>
                        <span className="text-text-primary font-bold">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-between pt-3 border-t border-border font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <span>Ver Sistemas en Producción</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
