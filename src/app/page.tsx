'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BrandIntro } from '@/components/brand/BrandIntro';
import { HeroEditorial } from '@/components/home/HeroEditorial';
import { InteractiveProductShowcase } from '@/components/ecosystem/InteractiveProductShowcase';
import { EcosystemArchitecture } from '@/components/ecosystem/EcosystemArchitecture';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { BrandIdentitySheet } from '@/components/brand/BrandIdentitySheet';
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
} from 'lucide-react';

export default function HomePage() {
  const anchorProject = PROJECTS_CATALOG[0];
  const satelliteProjects = PROJECTS_CATALOG.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <BrandIntro />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECTION A (OBSIDIAN ABYSS #050608): MONUMENTAL HERO & REACTIVE NODE TOPOLOGY */}
        <HeroEditorial />

        {/* SECTION B (CARBON STUDIO #07090E): BESPOKE PRODUCT OBJECTS & 3D FANNING DECK */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border">
          <InteractiveProductShowcase />
        </section>

        {/* SECTION C (ARCHITECTURAL IVORY #F4F1EA): PRETEXT DYNAMIC TYPOGRAPHY & RESEARCH LAB */}
        <section className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border-stone space-y-14">
            {/* Editorial Section Header on Ivory */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border-stone">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  <span>02 // COMPOSICIÓN EDITORIAL &amp; INGENIERÍA DE INTERACCIÓN</span>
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
                  Abrir Laboratorio Completo
                </Button>
              </Link>
            </div>

            {/* Live Pretext Interactive Demo */}
            <PretextEditorialEngine />

            {/* Asymmetric 12-Column Architectural Bento Grid (7-Col Anchor + 5-Col Stacked Satellites) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {anchorProject && (
                <article className="lg:col-span-7 p-7 sm:p-9 rounded-2xl surface-depth-light border border-border-stone flex flex-col justify-between gap-8 hover:border-[#9B4E36] transition-all">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-[#9B4E36] font-bold">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>PROYECTO ANCLA // EXP-01 · {anchorProject.category.toUpperCase()}</span>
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
                        ARQUITECTURA INTERNA VERIFICADA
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

              <div className="lg:col-span-5 flex flex-col gap-6">
                {satelliteProjects.map((proj, index) => (
                  <article
                    key={proj.id}
                    className="flex-1 p-6 rounded-2xl surface-depth-light border border-border-stone flex flex-col justify-between gap-5 hover:border-[#9B4E36] transition-all"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#9B4E36] font-bold">
                          EXP-0{index + 2} · {proj.category.toUpperCase()}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface-stone text-ink-primary text-[10px]">
                          {proj.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-ink-primary">
                        {proj.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-border-stone">
                      <div className="grid grid-cols-2 gap-2">
                        {proj.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="p-2 rounded bg-surface-ivory border border-border-stone font-mono"
                          >
                            <div className="text-[9px] text-ink-tertiary uppercase">{m.label}</div>
                            <div className="text-xs font-bold text-ink-primary mt-0.5">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {proj.techStack.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-stone text-ink-secondary"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/projects#${proj.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#9B4E36] hover:underline"
                        >
                          <span>Explorar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D (OBSIDIAN #050608): SYSTEM TOPOLOGY & INTERACTIVE BRAND IDENTITY SHEET */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border space-y-24">
          {/* D.1 Connected Spatial Architecture */}
          <div className="space-y-10">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                03 // ARQUITECTURA CONECTADA DEL SISTEMA
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
                Mapa de Módulos, Distribución Criptográfica y Autoría
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Inspecciona cómo se articula el núcleo de NEXORA con cada dominio funcional de la plataforma.
              </p>
            </div>

            <EcosystemArchitecture />
          </div>

          {/* D.2 Interactive Brand Identity Specification Sheet */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  04 // IDENTIDAD VISUAL &amp; GEOMETRÍA VECTORIAL
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
                  Hoja de Identidad NEXORA sobre Sustratos Claros y Oscuros
                </h2>
              </div>
              <Link
                href="/about"
                className="font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
              >
                Conocer Filosofía de Alvryx →
              </Link>
            </div>

            <BrandIdentitySheet />
          </div>
        </section>

        {/* SECTION E (WARM STONE & IVORY #EAE5DB): ALVRYX AUTHORSHIP, DOCS & CHANGELOG */}
        <section className="w-full bg-surface-stone text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border-stone space-y-20">
            {/* E.1 Alvryx Editorial Profile Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-2xl bg-surface-alabaster border border-border-stone shadow-editorial-light">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <span>05 // AUTORÍA E INGENIERÍA · ALVRYX</span>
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

            {/* E.2 Documentation & Immutable Changelog Grid on Light Stone */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Documentation (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between border-b border-border-stone pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B4E36] font-bold block">
                      06 // DOCUMENTACIÓN EDITORIAL
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary mt-1">
                      Especificaciones y Manuales Técnicos
                    </h3>
                  </div>
                  <Link
                    href="/docs"
                    className="font-mono text-xs font-bold text-ink-secondary hover:text-ink-primary"
                  >
                    Todos los Manuales →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DOCS_ARTICLES.map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="group p-5 rounded-xl bg-surface-alabaster border border-border-stone hover:border-ink-primary transition-all flex flex-col justify-between gap-4 shadow-editorial-light"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-[11px] text-ink-tertiary">
                          <span className="text-[#9B4E36] font-semibold">{doc.category}</span>
                          <span>{doc.readingTime}</span>
                        </div>
                        <h4 className="font-display text-base font-bold text-ink-primary group-hover:text-[#9B4E36] transition-colors">
                          {doc.title}
                        </h4>
                        <p className="text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                          {doc.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-primary">
                        <BookOpen className="w-3.5 h-3.5 text-[#9B4E36]" />
                        <span>Leer Especificación</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-auto group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Changelog & Support (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-between border-b border-border-stone pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B4E36] font-bold block">
                      07 // HISTORIAL DE VERSIONES
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary mt-1">
                      Registro de Lanzamientos
                    </h3>
                  </div>
                  <Link
                    href="/changelog"
                    className="font-mono text-xs font-bold text-ink-secondary hover:text-ink-primary"
                  >
                    Changelog →
                  </Link>
                </div>

                <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-5 shadow-editorial-light">
                  {CHANGELOG_FEED.map((entry, idx) => (
                    <div
                      key={entry.version}
                      className={`pl-4 border-l-2 ${
                        idx === 0 ? 'border-[#9B4E36]' : 'border-border-stone'
                      } space-y-1`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-ink-primary">{entry.version}</span>
                        <span className="text-ink-tertiary">{entry.date}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-ink-primary">
                        {entry.title}
                      </h4>
                      <p className="text-xs text-ink-secondary line-clamp-2">{entry.summary}</p>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-border-stone flex items-center justify-between gap-3">
                    <Link href="/support" className="w-full">
                      <Button
                        variant="dark"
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
      </main>

      <Footer />
    </div>
  );
}
