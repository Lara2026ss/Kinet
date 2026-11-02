'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BrandIntro } from '@/components/brand/BrandIntro';
import { HeroEditorial } from '@/components/home/HeroEditorial';
import { InteractiveProductShowcase } from '@/components/ecosystem/InteractiveProductShowcase';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { Button } from '@/components/ui/Button';
import {
  PROJECTS_CATALOG,
  CHANGELOG_FEED,
  DOCS_ARTICLES,
} from '@/data/ecosystemData';
import {
  ArrowRight,
  BookOpen,
  LifeBuoy,
  FileCheck2,
  Compass,
  Cpu,
  Layers,
} from 'lucide-react';

export default function HomePage() {
  const anchorProject = PROJECTS_CATALOG[0];

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <BrandIntro />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECCIÓN 1: HERO MONUMENTAL CON GRAFO NODAL DE TOPOLOGÍA */}
        <HeroEditorial />

        {/* SECCIÓN 2: CATÁLOGO DE PRODUCTOS DEL ECOSISTEMA (ZENITHPULSE, ALVRYX WORKS, COLD-GAS LAB) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border">
          <InteractiveProductShowcase />
        </section>

        {/* SECCIÓN 3: LABORATORIO EXPERIMENTAL (PRETEXT EN MEMORIA + PIEZA DESTACADA SOBRE MARFIL) */}
        <section className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border-stone space-y-14">
            {/* Cabecera Editorial sobre Marfil */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border-stone">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  <span>LABORATORIO EXPERIMENTAL</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary leading-[1.06]">
                  Tipografía calculada en memoria y experimentos de física a 120Hz.
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Exploramos más allá del layout estático tradicional: medición de glifos en espacio de usuario inspirada en <strong>Pretext</strong>, calibración de amortiguamiento crítico y geometría vectorial en espacio negativo.
                </p>
              </div>
              <Link href="/projects" className="shrink-0">
                <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Ver Laboratorio Completo
                </Button>
              </Link>
            </div>

            {/* Motor Tipográfico Pretext Interactivo */}
            <PretextEditorialEngine />

            {/* Pieza Destacada del Laboratorio (1 Proyecto Principal + Panel Lateral hacia /projects) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {anchorProject && (
                <article className="lg:col-span-8 p-7 sm:p-9 rounded-2xl surface-depth-light border border-border-stone flex flex-col justify-between gap-8 hover:border-[#9B4E36] transition-all">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-[#9B4E36] font-bold">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>PIEZA DESTACADA · {anchorProject.category.toUpperCase()}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-ink-primary text-surface-ivory text-[10px] uppercase tracking-wider">
                        {anchorProject.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
                      {anchorProject.title}
                    </h3>

                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                      {anchorProject.summary}
                    </p>

                    <div className="p-4 rounded-xl bg-surface-ivory border border-border-stone space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-tertiary">
                        ARQUITECTURA INTERNA
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {anchorProject.details}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-5 border-t border-border-stone">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {anchorProject.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3 rounded-lg bg-surface-ivory border border-border-stone font-mono"
                        >
                          <div className="text-[10px] text-ink-tertiary uppercase">{m.label}</div>
                          <div className="text-sm font-bold text-ink-primary mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {anchorProject.techStack.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded text-[10px] font-mono bg-surface-stone text-ink-primary font-semibold"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/projects#${anchorProject.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#9B4E36] hover:underline"
                      >
                        <span>Inspeccionar Especificación</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Panel Lateral: Acceso a Proyectos Satélite y Hoja de Marca */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-6 p-7 rounded-2xl bg-surface-alabaster border border-border-stone shadow-editorial-light">
                <div className="space-y-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" />
                    <span>MÁS INVESTIGACIÓN</span>
                  </div>
                  <h4 className="font-display text-xl font-bold text-ink-primary">
                    Simuladores y Modelado Numérico en I+D
                  </h4>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    NEXORA mantiene en experimentación activa toberas supersónicas De Laval con integración Runge-Kutta 4, análisis espectral WASAPI y sistemas de memoria compartida.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-border-stone">
                  <Link href="/projects" className="w-full block">
                    <Button variant="dark" className="w-full justify-between" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Explorar Todos los Proyectos
                    </Button>
                  </Link>
                  <Link href="/brand" className="w-full block">
                    <Button variant="outline" className="w-full justify-between border-border-stone" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Identidad Visual &amp; Isotipo N×A
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4: ESPECIFICACIONES TÉCNICAS Y REGISTRO DE VERSIONES (DOCS + CHANGELOG RESUMIDOS) */}
        <section className="w-full bg-[#08080B] text-text-primary border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Documentación (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent font-bold block">
                      DOCUMENTACIÓN TÉCNICA
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary mt-1">
                      Especificaciones y Manuales
                    </h3>
                  </div>
                  <Link
                    href="/docs"
                    className="font-mono text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    Todos los Manuales →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DOCS_ARTICLES.slice(0, 4).map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="group p-5 rounded-xl bg-surface/80 border border-border hover:border-white/20 transition-all flex flex-col justify-between gap-4 shadow-sm"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-[11px] text-text-tertiary">
                          <span className="text-accent font-semibold">{doc.category}</span>
                          <span>{doc.readingTime}</span>
                        </div>
                        <h4 className="font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                          {doc.title}
                        </h4>
                        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                          {doc.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-text-primary">
                        <BookOpen className="w-3.5 h-3.5 text-accent" />
                        <span>Leer Especificación</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-auto group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Changelog & Versiones (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent font-bold block">
                      REGISTRO DE CAMBIOS
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary mt-1">
                      Versiones Publicadas
                    </h3>
                  </div>
                  <Link
                    href="/changelog"
                    className="font-mono text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    Historial Completo →
                  </Link>
                </div>

                <div className="p-6 rounded-xl bg-surface/80 border border-border space-y-5 shadow-sm">
                  {CHANGELOG_FEED.slice(0, 3).map((entry, idx) => (
                    <div
                      key={entry.version}
                      className={`pl-4 border-l-2 ${
                        idx === 0 ? 'border-accent' : 'border-border'
                      } space-y-1`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-text-primary">{entry.version}</span>
                        <span className="text-text-tertiary">{entry.date}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-text-primary">
                        {entry.title}
                      </h4>
                      <p className="text-xs text-text-secondary line-clamp-2">{entry.summary}</p>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                    <Link href="/support" className="w-full">
                      <Button
                        variant="secondary"
                        className="w-full justify-between"
                        leftIcon={<LifeBuoy className="w-4 h-4 text-accent" />}
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                      >
                        Abrir Canal de Soporte Técnico
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 5: CIERRE CON AUTORÍA DE ALVRYX Y GARANTÍAS DE ARQUITECTURA */}
        <section className="w-full bg-surface-stone text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border-stone space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-2xl bg-surface-alabaster border border-border-stone shadow-editorial-light">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <span>AUTORÍA E INGENIERÍA · ALVRYX</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-ink-primary">
                  Construido con obsesión por el rendimiento nativo, la claridad visual y la verdad técnica.
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  <strong>NEXORA</strong> es el ecosistema oficial donde <strong>Alvryx</strong> publica sus aplicaciones de escritorio, simuladores físicos y servicios cloud sin intermediarios comerciales, sin telemetría invasiva y con verificación criptográfica abierta.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href="/about">
                    <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Perfil Completo de Alvryx
                    </Button>
                  </Link>
                  <Link href="/downloads#verifier">
                    <Button
                      variant="primary"
                      className="border-border-stone"
                      leftIcon={<FileCheck2 className="w-4 h-4 text-[#9B4E36]" />}
                    >
                      Verificador SHA-256 Local
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#090B0F] text-[#F4F2ED] p-7 sm:p-8 border border-[#090B0F] space-y-5 shadow-architectural">
                <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs">
                  <span className="text-emerald-400 font-semibold">GARANTÍAS DE ARQUITECTURA</span>
                  <span>ALVRYX // NEXORA</span>
                </div>
                <ul className="space-y-3 text-xs font-mono text-text-secondary">
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span>Telemetría / Rastreo Comercial:</span>
                    <span className="text-emerald-400 font-bold">0% (Inexistente)</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span>Inspección Binaria Server-Side:</span>
                    <span className="text-text-primary">PE/MZ x64 + ZIP Guard</span>
                  </li>
                  <li className="flex items-center justify-between pb-1">
                    <span>Verificación Local en Navegador:</span>
                    <span className="text-domain-coldgas">Web Crypto FIPS 180-4</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
