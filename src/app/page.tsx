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
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <BrandIntro />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO CON IDENTIDAD ALVRYX, MENSAJE CORPORATIVO Y TOPOLOGÍA INTERACTIVA */}
        <HeroEditorial />

        {/* 2. INTRODUCCIÓN EDITORIAL: QUÉ ES ALVRYX Y SU ENFOQUE TECNOLÓGICO */}
        <section className="w-full bg-[#050811] border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent font-semibold">
                  <span>ARQUITECTURA DE SISTEMAS SOBERANOS</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-text-primary leading-[1.08]">
                  Ingeniería de software soberano, computación avanzada y sistemas deterministas.
                </h2>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs text-text-primary hover:text-accent transition-colors"
                  >
                    <span>Conocer la empresa y filosofía en /about</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 lg:pl-8 lg:border-l border-border">
                <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                  Las herramientas de software y la infraestructura crítica suelen depender de servicios opacos y telemetría invasiva.{' '}
                  <strong className="text-text-primary font-semibold">ALVRYX</strong> desarrolla software soberano, simuladores interactivos de física, infraestructura MCP y distribución verificada criptográficamente.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-border/80">
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] text-accent uppercase tracking-wider font-semibold">
                      01 · PRODUCTOS
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Soluciones definidas con versión, requisitos, estado real y acceso a su ficha individual en{' '}
                      <Link href="/products" className="text-text-primary underline underline-offset-4">
                        /products
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] text-domain-coldgas uppercase tracking-wider font-semibold">
                      02 · PROYECTOS
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Investigaciones de física, tipografía e identidad explorables de forma independiente en{' '}
                      <Link href="/projects" className="text-text-primary underline underline-offset-4">
                        /projects
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider font-semibold">
                      03 · DISTRIBUCIÓN
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Centro de descargas con sumas SHA-256 certificadas y auditoría local en{' '}
                      <Link href="/downloads" className="text-text-primary underline underline-offset-4">
                        /downloads
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SELECCIÓN DE PRODUCTOS DESTACADOS (CONDUCE A /products Y /products/[slug]) */}
        <section className="w-full bg-[#08080B] border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-x border-border space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  <span>CATÁLOGO DE PRODUCTOS</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
                  Productos y Soluciones de ALVRYX
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Cada producto cuenta con una página dedicada con especificaciones verificables, estado de desarrollo real, documentación y opciones de descarga o ejecución.
                </p>
              </div>
              <Link href="/products" className="shrink-0">
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Ver Catálogo de Productos ({PRODUCTS_CATALOG.length})
                </Button>
              </Link>
            </div>

            {/* Composición editorial asimétrica para los 4 productos (sin cuadrícula repetitiva genérica) */}
            <div className="divide-y divide-border border-y border-border">
              {PRODUCTS_CATALOG.map((product, index) => {
                const accentColor =
                  product.slug === 'zenithpulse'
                    ? 'text-domain-zenith'
                    : product.slug === 'alvryx-works'
                    ? 'text-domain-works'
                    : product.slug === 'cold-gas-lab'
                    ? 'text-domain-coldgas'
                    : product.slug === 'mcp'
                    ? 'text-blue-400'
                    : 'text-accent';

                return (
                  <article
                    key={product.id}
                    className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start group"
                  >
                    <div className="lg:col-span-3 space-y-2">
                      <div className="flex items-center gap-2.5 font-mono text-xs">
                        <span className="text-text-tertiary">0{index + 1}</span>
                        <span className="text-border-bright">·</span>
                        <span className={`font-semibold uppercase ${accentColor}`}>
                          {product.category}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-text-primary group-hover:text-white transition-colors">
                        <Link href={`/products/${product.slug}`} className="hover:underline">
                          {product.title}
                        </Link>
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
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
                        <span className="font-mono text-xs text-text-tertiary">
                          v{product.version}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <p className={`font-mono text-xs ${accentColor}`}>{product.tagline}</p>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {product.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-[11px] text-text-tertiary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 h-full">
                      <div className="text-left lg:text-right font-mono text-xs text-text-tertiary">
                        <div>{product.architecture}</div>
                        <div className="text-text-secondary mt-0.5">{product.sizeFormatted}</div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-surface-elevated hover:bg-surface-ivory text-text-primary hover:text-[#08080B] border border-border font-mono text-xs font-semibold transition-colors"
                        >
                          <span>Ficha del Producto</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        {product.downloadAvailable && (
                          <Link
                            href="/downloads"
                            aria-label={`Ir a descargas de ${product.title}`}
                            className="p-2 rounded-md bg-surface border border-border hover:border-domain-coldgas text-domain-coldgas transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </Link>
                        )}
                        {product.externalUrl && (
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Abrir ${product.title} en nueva pestaña`}
                            className="p-2 rounded-md bg-surface border border-border hover:border-domain-works text-domain-works transition-colors"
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border">
          <InteractiveProductShowcase />
        </section>

        {/* 5. SELECCIÓN DE PROYECTOS DESTACADOS + MOTOR PRETEXT SOBRE MARFIL */}
        <section className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border-stone space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border-stone">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  <span>PROJECTS &amp; RESEARCH LAB</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary leading-[1.06]">
                  Proyectos de Investigación y Desarrollo Experimental
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  A diferencia de los productos terminados, la sección de <strong>Proyectos</strong> documenta las investigaciones técnicas, motores matemáticos y sistemas de diseño que pueden explorarse de forma individual.
                </p>
              </div>
              <Link href="/projects" className="shrink-0">
                <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explorar Catálogo de Proyectos
                </Button>
              </Link>
            </div>

            {/* Listado Editorial de Proyectos con acceso a /projects/[slug] */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS_CATALOG.map((project, idx) => (
                <article
                  key={project.id}
                  className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone flex flex-col justify-between gap-6 hover:border-[#9B4E36] transition-colors shadow-editorial-light"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#9B4E36] font-bold">
                        0{idx + 1} · {project.category.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-stone text-ink-primary text-[10px] uppercase font-semibold">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-ink-primary tracking-tight">
                      <Link href={`/projects/${project.slug}`} className="hover:underline">
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border-stone">
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded bg-surface-ivory border border-border-stone font-mono"
                        >
                          <div className="text-[9px] text-ink-tertiary uppercase">{m.label}</div>
                          <div className="text-xs font-bold text-ink-primary mt-0.5">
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
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-stone text-ink-primary font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#9B4E36] hover:underline"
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
            <div className="pt-6 border-t border-border-stone space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold block">
                    DEMOSTRACIÓN EN VIVO · PRETEXT ENGINE
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink-primary mt-0.5">
                    Cálculo de saltos de línea en espacio de usuario (0 DOM Reflows)
                  </h3>
                </div>
                <Link
                  href="/products/pretext"
                  className="font-mono text-xs font-bold text-[#9B4E36] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Ficha técnica de Pretext</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <PretextEditorialEngine />
            </div>
          </div>
        </section>

        {/* 6. ACCESO A DOCUMENTACIÓN, NOVEDADES (CHANGELOG) Y BLOG EDITORIAL */}
        <section className="w-full bg-[#08080B] text-text-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-x border-border space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Documentación (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent font-bold block">
                      DOCUMENTATION
                    </span>
                    <h3 className="font-display text-2xl font-bold text-text-primary mt-1">
                      Manuales y Referencias
                    </h3>
                  </div>
                  <Link
                    href="/docs"
                    className="font-mono text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    Ir a /docs →
                  </Link>
                </div>

                <div className="divide-y divide-border border-y border-border">
                  {DOCS_ARTICLES.slice(0, 4).map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="group py-4 flex items-start justify-between gap-4 hover:bg-surface/40 px-2 rounded transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-mono text-[10px] text-text-tertiary">
                          <span className="text-accent font-semibold">{doc.product}</span>
                          <span>·</span>
                          <span>{doc.readingTime}</span>
                        </div>
                        <h4 className="font-display text-sm font-bold text-text-primary group-hover:text-accent transition-colors">
                          {doc.title}
                        </h4>
                      </div>
                      <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-accent shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Blog Editorial (4 Cols) */}
              <div className="lg:col-span-4 space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-domain-coldgas font-bold block">
                      EDITORIAL BLOG
                    </span>
                    <h3 className="font-display text-2xl font-bold text-text-primary mt-1">
                      Artículos de Ingeniería
                    </h3>
                  </div>
                  <Link
                    href="/blog"
                    className="font-mono text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    Ir a /blog →
                  </Link>
                </div>

                <div className="space-y-4">
                  {BLOG_POSTS.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group block p-4 rounded-xl bg-surface/70 border border-border hover:border-border-bright transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-text-tertiary">
                        <span className="text-domain-coldgas font-semibold">{post.category}</span>
                        <span>{post.date}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-text-primary group-hover:text-white leading-snug">
                        {post.title}
                      </h4>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-secondary group-hover:text-accent">
                        <FileText className="w-3 h-3" />
                        <span>Leer artículo ({post.readingTime})</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Changelog (3 Cols) */}
              <div className="lg:col-span-3 space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400 font-bold block">
                      CHANGELOG
                    </span>
                    <h3 className="font-display text-2xl font-bold text-text-primary mt-1">
                      Versiones
                    </h3>
                  </div>
                  <Link
                    href="/changelog"
                    className="font-mono text-xs font-bold text-text-secondary hover:text-text-primary"
                  >
                    /changelog →
                  </Link>
                </div>

                <div className="space-y-4">
                  {CHANGELOG_FEED.slice(0, 3).map((entry, idx) => (
                    <div
                      key={entry.version}
                      className={`pl-3.5 border-l-2 ${
                        idx === 0 ? 'border-accent' : 'border-border'
                      } space-y-1`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-text-primary">{entry.version}</span>
                        <span className="text-text-tertiary">{entry.product}</span>
                      </div>
                      <h4 className="font-display text-xs font-bold text-text-primary leading-snug">
                        {entry.title}
                      </h4>
                      <p className="text-[11px] text-text-tertiary">{entry.date}</p>
                    </div>
                  ))}

                  <div className="pt-2">
                    <Link href="/support" className="block">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="w-full justify-between"
                        leftIcon={<LifeBuoy className="w-3.5 h-3.5 text-accent" />}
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

        {/* 7. CIERRE EDITORIAL: LA VISIÓN DE ALVRYX */}
        <section className="w-full bg-surface-stone text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-x border-border-stone">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-2xl bg-surface-alabaster border border-border-stone shadow-editorial-light">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.16em]">
                  <span>ALVRYX TECHNOLOGIES</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-ink-primary">
                  Precisión arquitectónica, código determinista e independencia tecnológica.
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  <strong>ALVRYX</strong> desarrolla herramientas que eliminan dependencias opacas. Cada solución, simulador y conector MCP publicado responde a estándares auditables de rendimiento nativo y soberanía técnica.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href="/about">
                    <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Conocer ALVRYX
                    </Button>
                  </Link>
                  <Link href="/brand">
                    <Button
                      variant="primary"
                      className="border-border-stone"
                      leftIcon={<Sparkles className="w-4 h-4 text-blue-500" />}
                    >
                      Dossier de Marca
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" className="border-border-stone text-ink-primary">
                      Contactar Ingeniería
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#050811] text-[#F8FAFC] p-7 sm:p-8 border border-border space-y-6 shadow-architectural">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <AlvryxSymbolSvg size={36} />
                    <div>
                      <div className="font-display text-sm font-bold text-text-primary">
                        ALVRYX
                      </div>
                      <div className="font-mono text-[10px] text-text-tertiary">
                        SOVEREIGN SYSTEMS
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface border border-border text-accent">
                    EMPRESA MATRIZ
                  </span>
                </div>

                <ul className="space-y-3 text-xs font-mono text-text-secondary">
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span>Organización:</span>
                    <span className="text-text-primary font-bold">ALVRYX Technologies</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span>Enfoque Central:</span>
                    <span className="text-text-primary font-bold">Sistemas Soberanos</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span>Identidad Oficial:</span>
                    <span className="text-accent font-semibold">A Geométrica Dinámica</span>
                  </li>
                  <li className="flex items-center justify-between pb-1">
                    <span>Integridad de Software:</span>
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
