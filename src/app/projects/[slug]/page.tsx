'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PROJECTS_CATALOG } from '@/data/ecosystemData';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { BrandIdentitySheet } from '@/components/brand/BrandIdentitySheet';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  CheckCircle2,
  Compass,
  Layers,
  Terminal,
} from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const project = PROJECTS_CATALOG.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-text-primary">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-24 text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Proyecto no encontrado</h1>
          <p className="text-text-secondary text-sm">
            El proyecto solicitado no existe en el registro de investigación de ALVRYX.
          </p>
          <Link href="/projects">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Volver al Catálogo de Proyectos
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* TOP DARK RESEARCH HEADER */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
          {/* Breadcrumb */}
          <div className="pb-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono">
              <Link href="/" className="text-text-tertiary hover:text-text-primary">
                Home
              </Link>
              <span className="text-text-tertiary">/</span>
              <Link href="/projects" className="text-text-secondary hover:text-text-primary">
                Projects
              </Link>
              <span className="text-text-tertiary">/</span>
              <span className="text-text-primary font-semibold">{project.title}</span>
            </nav>
            <span className="font-mono text-xs text-text-tertiary">
              RESEARCH RECORD · {project.slug.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                  {project.category}
                </span>
                <span className="text-text-tertiary">·</span>
                <Badge variant={project.status === 'Active' ? 'emerald' : 'amber'}>
                  {project.status}
                </Badge>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                {project.summary}
              </p>

              <p className="text-sm sm:text-base text-text-tertiary leading-relaxed">
                {project.details}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.relatedProductSlug && (
                  <Link href={`/products/${project.relatedProductSlug}`}>
                    <Button
                      variant="primary"
                      leftIcon={<Layers className="w-4 h-4" />}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Ver Producto Relacionado
                    </Button>
                  </Link>
                )}
                <Link href="/projects">
                  <Button variant="secondary" leftIcon={<Compass className="w-4 h-4" />}>
                    Todos los Proyectos
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl surface-depth-dark border border-border p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-wider text-accent font-bold border-b border-border pb-3">
                  MÉTRICAS Y ESPECIFICACIÓN
                </div>
                <div className="space-y-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-lg bg-background border border-border flex items-center justify-between font-mono text-xs"
                    >
                      <span className="text-text-secondary">{m.label}:</span>
                      <span className="text-text-primary font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border">
                <div className="font-mono text-[11px] text-text-tertiary uppercase flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-accent" />
                  <span>STACK UTILIZADO</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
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
            </div>
          </div>
        </div>

        {/* EDITORIAL IVORY SECTION: PROBLEM, METHODOLOGY & OUTCOMES */}
        <section className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-x border-border-stone space-y-12">
            <div className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-3 shadow-editorial-light">
              <div className="font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold">
                PROBLEMA DE INGENIERÍA ABORDADO
              </div>
              <p className="text-base sm:text-lg text-ink-primary font-medium leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-4 shadow-editorial-light">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold">
                  <Cpu className="w-4 h-4" />
                  <span>PROCESO Y METODOLOGÍA TÉCNICA</span>
                </div>
                <ul className="space-y-3">
                  {project.methodology.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink-secondary">
                      <span className="font-mono text-xs font-bold text-[#9B4E36] mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-4 shadow-editorial-light">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-700 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>RESULTADOS VERIFICABLES EN ALVRYX</span>
                </div>
                <ul className="space-y-3">
                  {project.outcomes.map((out, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink-secondary">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contextual Live Sandbox if applicable */}
            {project.sandboxId === 'pretext' && (
              <div className="pt-6 border-t border-border-stone space-y-6">
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Demostración Interactiva del Proyecto
                </h2>
                <PretextEditorialEngine />
              </div>
            )}
          </div>
        </section>

        {project.sandboxId === 'aperture' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-x border-border space-y-6">
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Inspección Interactiva del Sistema Geométrico N×A
            </h2>
            <BrandIdentitySheet />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
