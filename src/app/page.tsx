'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BrandIntro } from '@/components/brand/BrandIntro';
import { HeroEditorial } from '@/components/home/HeroEditorial';
import { InteractiveProductShowcase } from '@/components/ecosystem/InteractiveProductShowcase';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { AlvryxSymbolSvg } from '@/components/brand/AlvryxLogo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  PRODUCTS_CATALOG,
  PROJECTS_CATALOG,
  CHANGELOG_FEED,
  DOCS_ARTICLES,
  BLOG_POSTS,
} from '@/data/ecosystemData';
import {
  ArrowRight,
  ArrowUpRight,
  LifeBuoy,
  Compass,
  Layers,
  Download,
  Sparkles,
  FileText,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-text-primary selection:bg-blue-600 selection:text-white">
      <BrandIntro />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO MONUMENTAL: ÓRBITA EDITORIAL + AMBIENT FIELD */}
        <HeroEditorial />

        {/* 2. ARQUITECTURA DE SISTEMAS SOBERANOS: IDENTIDAD Y FUNDAMENTOS */}
        <section id="ecosystem-intro" className="w-full bg-[#050811] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3B82F6]" />
                  <span>ARQUITECTURA DE SISTEMAS SOBERANOS</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
                  Ingeniería nativa, computación determinista y control absoluto.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Las dependencias opacas y la telemetría invasiva comprometen la soberanía técnica.{' '}
                  <strong className="text-white font-semibold">ALVRYX</strong> desarrolla software con rendimiento bare-metal, modelos físicos rigurosos y distribución verificada criptográficamente con cero intermediarios.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs text-blue-400 hover:text-white transition-colors"
                  >
                    <span>Conocer la filosofía y estructura corporativa en /about</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 lg:pl-10 lg:border-l border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="glass-surface p-6 rounded-2xl border border-white/10 space-y-2.5">
                    <div className="font-mono text-xs text-blue-400 uppercase tracking-wider font-bold">
                      01 · PRODUCTOS
                    </div>
                    <h3 className="font-display text-base font-bold text-white">Sistemas Terminados</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Soluciones definitivas con especificación, versión, estado verificable y ficha técnica en{' '}
                      <Link href="/products" className="text-white underline underline-offset-4 hover:text-blue-400">
                        /products
                      </Link>.
                    </p>
                  </div>

                  <div className="glass-surface p-6 rounded-2xl border border-white/10 space-y-2.5">
                    <div className="font-mono text-xs text-sky-400 uppercase tracking-wider font-bold">
                      02 · PROYECTOS
                    </div>
                    <h3 className="font-display text-base font-bold text-white">Laboratorio Físico</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Investigaciones experimentales de dinámica de gases, FFT acústica e interacción en{' '}
                      <Link href="/projects" className="text-white underline underline-offset-4 hover:text-sky-400">
                        /projects
                      </Link>.
                    </p>
                  </div>

                  <div className="glass-surface p-6 rounded-2xl border border-white/10 space-y-2.5">
                    <div className="font-mono text-xs text-emerald-400 uppercase tracking-wider font-bold">
                      03 · DISTRIBUCIÓN
                    </div>
                    <h3 className="font-display text-base font-bold text-white">Integridad SHA-256</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Binarios y artefactos firmados con auditoría de integridad en el navegador mediante{' '}
                      <Link href="/downloads" className="text-white underline underline-offset-4 hover:text-emerald-400">
                        /downloads
                      </Link>.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#090F20] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="text-xs text-slate-300">
                      <span className="text-white font-semibold">Integridad Determinista:</span> Todos los binarios se auditan con Web Crypto API en tiempo real.
                    </div>
                  </div>
                  <Link
                    href="/downloads#verifier"
                    className="font-mono text-xs font-semibold text-blue-400 hover:text-white shrink-0"
                  >
                    Abrir Verificador →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CATÁLOGO DE PRODUCTOS: COMPOSICIÓN EDITORIAL ASIMÉTRICA */}
        <section className="w-full bg-[#070B16] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  <span>CATÁLOGO DE PRODUCTOS</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                  Sistemas y Soluciones de ALVRYX
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Cada solución opera bajo su propia arquitectura técnica con especificaciones verificables, documentación auditable y acceso sin intermediarios.
                </p>
              </div>
              <Link href="/products" className="shrink-0">
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Ver Catálogo de Productos ({PRODUCTS_CATALOG.length})
                </Button>
              </Link>
            </div>

            {/* Fichas Arquitectónicas con Superficie Liquid Glass */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRODUCTS_CATALOG.map((product, index) => {
                const accentColor =
                  product.slug === 'zenithpulse'
                    ? 'text-sky-400'
                    : product.slug === 'alvryx-works'
                    ? 'text-emerald-400'
                    : product.slug === 'cold-gas-lab'
                    ? 'text-cyan-400'
                    : product.slug === 'mcp'
                    ? 'text-blue-400'
                    : 'text-indigo-400';

                return (
                  <article
                    key={product.id}
                    className="glass-surface p-7 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between gap-6 group hover:border-blue-500/50 transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">0{index + 1}</span>
                          <span className="text-slate-600">·</span>
                          <span className={`font-semibold uppercase tracking-wider ${accentColor}`}>
                            {product.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              product.status === 'Available'
                                ? 'emerald'
                                : product.status === 'Beta'
                                ? 'amber'
                                : 'neutral'
                            }
                          >
                            {product.status}
                          </Badge>
                          <span className="font-mono text-xs text-slate-400">v{product.version}</span>
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                        <Link href={`/products/${product.slug}`} className="hover:underline">
                          {product.title}
                        </Link>
                      </h3>

                      <p className={`font-mono text-xs ${accentColor}`}>{product.tagline}</p>

                      <p className="text-sm text-slate-300 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {product.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-[#0A1224] border border-white/10 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                      <div className="font-mono text-xs text-slate-400">
                        <div>{product.architecture}</div>
                        <div className="text-slate-300 font-semibold">{product.sizeFormatted}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                        >
                          <span>Ficha Técnica</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        {product.downloadAvailable && (
                          <Link
                            href="/downloads"
                            aria-label={`Descargar ${product.title}`}
                            className="p-2 rounded-lg bg-[#0A1224] border border-white/10 hover:border-blue-400 text-blue-400 transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </Link>
                        )}
                        {product.externalUrl && (
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Abrir ${product.title} externo`}
                            className="p-2 rounded-lg bg-[#0A1224] border border-white/10 hover:border-emerald-400 text-emerald-400 transition-colors"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. DEMOSTRACIÓN INTERACTIVA EN VIVO DE TECNOLOGÍA DISPONIBLE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10">
          <InteractiveProductShowcase />
        </section>

        {/* 5. SELECCIÓN DE PROYECTOS DESTACADOS + MOTOR PRETEXT */}
        <section className="w-full bg-[#050811] text-text-primary border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10 space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-950/80 border border-blue-500/30 text-blue-300 font-mono text-xs uppercase tracking-[0.16em]">
                  <Compass className="w-3.5 h-3.5 text-blue-400" />
                  <span>PROJECTS &amp; RESEARCH LAB</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
                  Proyectos de Investigación y Desarrollo Experimental
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  A diferencia de los productos terminados, la sección de <strong>Proyectos</strong> documenta investigaciones científicas, motores matemáticos y modelos de renderizado explorables de forma independiente.
                </p>
              </div>
              <Link href="/projects" className="shrink-0">
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explorar Catálogo de Proyectos
                </Button>
              </Link>
            </div>

            {/* Listado de Proyectos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS_CATALOG.map((project, idx) => (
                <article
                  key={project.id}
                  className="glass-surface p-7 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between gap-6 hover:border-blue-500/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-blue-400 font-bold">
                        0{idx + 1} · {project.category.toUpperCase()}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#0A1224] border border-white/10 text-slate-300 text-[10px] uppercase font-semibold">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                      <Link href={`/projects/${project.slug}`} className="hover:underline hover:text-blue-300 transition-colors">
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3 rounded-xl bg-[#091022] border border-white/10 font-mono"
                        >
                          <div className="text-[9px] text-slate-400 uppercase">{m.label}</div>
                          <div className="text-xs font-bold text-white mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0A1224] border border-white/10 text-slate-300 font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-blue-400 hover:text-white transition-colors"
                      >
                        <span>Ver Proyecto</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Demostración en vivo del motor tipográfico Pretext */}
            <div className="pt-8 border-t border-white/10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-400 font-bold block">
                    DEMOSTRACIÓN EN VIVO · PRETEXT ENGINE
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    Cálculo de saltos de línea en espacio de usuario (0 DOM Reflows)
                  </h3>
                </div>
                <Link
                  href="/products/pretext"
                  className="font-mono text-xs font-bold text-blue-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Ficha técnica de Pretext</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <PretextEditorialEngine />
            </div>
          </div>
        </section>

        {/* 6. INFRAESTRUCTURA MCP DISPONIBLE */}
        <section className="w-full bg-[#070B16] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-x border-white/10">
            {PRODUCTS_CATALOG.filter((product) => product.slug === 'mcp').map((product) => (
              <div key={product.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span>PUENTES E INTEGRACIONES MCP</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.05]">
                    Capa de herramientas para agentes inteligentes.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {product.description}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-white transition-colors"
                  >
                    Explorar Especificación ALVRYX MCP <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 lg:pl-10 lg:border-l border-white/10 space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 font-mono text-[11px] text-blue-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {product.features.map((feature, index) => (
                      <div key={feature} className="flex gap-4 py-4 text-sm text-slate-200">
                        <span className="font-mono text-xs text-blue-400 font-bold">0{index + 1}</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400">
                    Arquitectura JSON-RPC 2.0 determinista sobre stdio y SSE. Compatible con Google Antigravity, Claude Desktop, Cursor y entornos de agentes autónomos.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/docs/${product.docSlug}`}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-xs text-white hover:bg-white/10 transition-colors"
                    >
                      Guía de Integración
                    </Link>
                    <Link
                      href="/downloads"
                      className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    >
                      Centro de Descargas
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. DOCUMENTACIÓN, BLOG Y CHANGELOG */}
        <section className="w-full bg-[#050811] text-text-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Documentación (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-400 font-bold block">
                      DOCUMENTATION
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mt-1">
                      Manuales y Referencias
                    </h3>
                  </div>
                  <Link
                    href="/docs"
                    className="font-mono text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    Ir a /docs →
                  </Link>
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10">
                  {DOCS_ARTICLES.slice(0, 4).map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="group py-4 flex items-start justify-between gap-4 hover:bg-white/[0.03] px-3 rounded-lg transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                          <span className="text-blue-400 font-semibold">{doc.product}</span>
                          <span>·</span>
                          <span>{doc.readingTime}</span>
                        </div>
                        <h4 className="font-display text-sm font-bold text-slate-200 group-hover:text-blue-300 transition-colors">
                          {doc.title}
                        </h4>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Blog Editorial (4 Cols) */}
              <div className="lg:col-span-4 space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400 font-bold block">
                      EDITORIAL BLOG
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mt-1">
                      Artículos de Ingeniería
                    </h3>
                  </div>
                  <Link
                    href="/blog"
                    className="font-mono text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    Ir a /blog →
                  </Link>
                </div>

                <div className="space-y-4">
                  {BLOG_POSTS.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group block p-4 rounded-xl glass-surface border border-white/10 hover:border-blue-500/40 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span className="text-sky-400 font-semibold">{post.category}</span>
                        <span>{post.date}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-white group-hover:text-blue-300 leading-snug transition-colors">
                        {post.title}
                      </h4>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 group-hover:text-white">
                        <FileText className="w-3 h-3 text-blue-400" />
                        <span>Leer artículo ({post.readingTime})</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Changelog (3 Cols) */}
              <div className="lg:col-span-3 space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400 font-bold block">
                      CHANGELOG
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mt-1">
                      Versiones
                    </h3>
                  </div>
                  <Link
                    href="/changelog"
                    className="font-mono text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    /changelog →
                  </Link>
                </div>

                <div className="space-y-4">
                  {CHANGELOG_FEED.slice(0, 3).map((entry, idx) => (
                    <div
                      key={entry.version}
                      className={`pl-3.5 border-l-2 ${
                        idx === 0 ? 'border-blue-500' : 'border-white/15'
                      } space-y-1`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-white">{entry.version}</span>
                        <span className="text-slate-400">{entry.product}</span>
                      </div>
                      <h4 className="font-display text-xs font-bold text-slate-300 leading-snug">
                        {entry.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">{entry.date}</p>
                    </div>
                  ))}

                  <div className="pt-2">
                    <Link href="/support" className="block">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="w-full justify-between"
                        leftIcon={<LifeBuoy className="w-3.5 h-3.5 text-blue-400" />}
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        Centro de Soporte
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CIERRE ARQUITECTÓNICO: CREDENCIALES Y SOBERANÍA TÉCNICA */}
        <section className="w-full bg-[#04060E] text-text-primary border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-3xl glass-surface border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 font-mono text-xs uppercase tracking-[0.16em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3B82F6]" />
                  <span>ALVRYX TECHNOLOGIES · SISTEMAS SOBERANOS</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-white">
                  Precisión arquitectónica, código determinista e independencia tecnológica.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  <strong className="text-white font-semibold">ALVRYX</strong> desarrolla herramientas que eliminan dependencias opacas. Cada solución, simulador y conector MCP publicado responde a estándares auditables de rendimiento nativo y soberanía técnica.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href="/about">
                    <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Conocer ALVRYX
                    </Button>
                  </Link>
                  <Link href="/brand">
                    <Button
                      variant="secondary"
                      leftIcon={<Sparkles className="w-4 h-4 text-blue-400" />}
                    >
                      Dossier de Marca
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline">
                      Contactar Ingeniería
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#070C1A] text-[#F8FAFC] p-7 sm:p-8 border border-white/10 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <AlvryxSymbolSvg size={36} />
                    <div>
                      <div className="font-display text-sm font-bold text-white">
                        ALVRYX
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        SOVEREIGN SYSTEMS
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-blue-500/10 border border-blue-400/30 text-blue-300 font-semibold">
                    EMPRESA MATRIZ
                  </span>
                </div>

                <ul className="space-y-3.5 text-xs font-mono text-slate-300">
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400">Organización:</span>
                    <span className="text-white font-bold">ALVRYX Technologies</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400">Enfoque Central:</span>
                    <span className="text-white font-bold">Sistemas Soberanos</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400">Identidad Oficial:</span>
                    <span className="text-blue-400 font-semibold">A Geométrica Dinámica</span>
                  </li>
                  <li className="flex items-center justify-between pb-1">
                    <span className="text-slate-400">Integridad de Software:</span>
                    <span className="text-emerald-400 font-semibold">SHA-256 (Web Crypto)</span>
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
