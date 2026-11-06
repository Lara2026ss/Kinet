'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import { PRODUCTS_CATALOG, ProductDetail } from '@/data/ecosystemData';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Lock,
  ShieldCheck,
  Layers,
  Cloud,
  Cpu,
  CheckCircle2,
  ChevronDown,
  Radio,
  Gauge,
  BookOpen,
  Code2,
} from 'lucide-react';

function ProductSchematicPreview({ slug }: { slug: string }) {
  if (slug === 'zenithpulse') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-auto rounded-lg bg-[#050608] border border-amber-500/30 p-3"
        role="img"
        aria-label="Esquema espectral FFT de ZenithPulse"
      >
        <text x="12" y="20" fill="#E58E3C" fontSize="9" fontFamily="monospace" fontWeight="bold">
          WASAPI LOOPBACK · ESPECTROGRAMA FFT
        </text>
        {[24, 38, 64, 92, 110, 86, 72, 98, 114, 80, 58, 46, 74, 88, 62, 44, 32, 26, 20, 14].map(
          (h, idx) => (
            <rect
              key={idx}
              x={14 + idx * 16.5}
              y={152 - h}
              width="11"
              height={h}
              rx="1.5"
              fill={idx >= 3 && idx <= 10 ? '#E58E3C' : '#232A38'}
            />
          )
        )}
        <line x1="10" y1="152" x2="350" y2="152" stroke="#2E3646" strokeWidth="1" />
      </svg>
    );
  }

  if (slug === 'alvryx-works') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-auto rounded-lg bg-[#050608] border border-emerald-500/30 p-3"
        role="img"
        aria-label="Esquema de topología cloud de Alvryx Works"
      >
        <text x="12" y="20" fill="#10B981" fontSize="9" fontFamily="monospace" fontWeight="bold">
          RENDER CLOUD · SERVICIO REST
        </text>
        <rect x="24" y="54" width="92" height="72" rx="6" fill="#11151E" stroke="#2E3646" />
        <text x="70" y="88" fill="#F4F1EA" fontSize="9" fontFamily="monospace" textAnchor="middle">
          WEBHOOKS
        </text>
        <text x="70" y="104" fill="#9BA2B0" fontSize="8" fontFamily="monospace" textAnchor="middle">
          HMAC-SHA256
        </text>

        <line x1="116" y1="90" x2="148" y2="90" stroke="#10B981" strokeWidth="1.5" />

        <rect
          x="148"
          y="46"
          width="104"
          height="88"
          rx="6"
          fill="#131B24"
          stroke="#10B981"
          strokeWidth="1.5"
        />
        <text
          x="200"
          y="84"
          fill="#F4F1EA"
          fontSize="10"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
        >
          ALVRYX WORKS
        </text>
        <text x="200" y="102" fill="#10B981" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          OPERATIVO
        </text>

        <line x1="252" y1="90" x2="280" y2="90" stroke="#10B981" strokeWidth="1.5" />
        <circle cx="310" cy="90" r="22" fill="#11151E" stroke="#10B981" />
        <text x="310" y="93" fill="#10B981" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          LIVE
        </text>
      </svg>
    );
  }

  if (slug === 'mcp') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-auto rounded-lg bg-[#050608] border border-blue-500/30 p-3"
        role="img"
        aria-label="Esquema de arquitectura Model Context Protocol de ALVRYX"
      >
        <text x="12" y="20" fill="#3B82F6" fontSize="9" fontFamily="monospace" fontWeight="bold">
          MODEL CONTEXT PROTOCOL (JSON-RPC 2.0 / STDIO &amp; SSE)
        </text>
        <rect x="20" y="50" width="85" height="75" rx="6" fill="#111827" stroke="#1E293B" />
        <text x="62" y="85" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          AGENTE IA
        </text>
        <text x="62" y="102" fill="#60A5FA" fontSize="8" fontFamily="monospace" textAnchor="middle">
          Cliente MCP
        </text>

        <line x1="105" y1="88" x2="145" y2="88" stroke="#3B82F6" strokeWidth="2" />
        <polygon points="145,84 153,88 145,92" fill="#3B82F6" />

        <rect x="155" y="44" width="115" height="88" rx="6" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="212" y="82" fill="#F8FAFC" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          ALVRYX MCP SUITE
        </text>
        <text x="212" y="98" fill="#10B981" fontSize="8" fontFamily="monospace" textAnchor="middle">
          Zalvryx · Files · Cloud
        </text>

        <line x1="270" y1="88" x2="295" y2="88" stroke="#3B82F6" strokeWidth="2" />
        <polygon points="295,84 303,88 295,92" fill="#3B82F6" />

        <circle cx="325" cy="88" r="22" fill="#111827" stroke="#10B981" />
        <text x="325" y="91" fill="#10B981" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          HOST
        </text>
      </svg>
    );
  }

  if (slug === 'pretext') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-auto rounded-lg bg-[#050608] border border-[#2563EB]/40 p-3"
        role="img"
        aria-label="Esquema de composición tipográfica Pretext en espacio de usuario"
      >
        <text x="12" y="20" fill="#2563EB" fontSize="9" fontFamily="monospace" fontWeight="bold">
          PRETEXT · USERLAND GLYPH LAYOUT (0 REFLOW)
        </text>
        {[40, 56, 72, 88, 104, 120, 136, 152].map((y, idx) => {
          const hasExclusion = idx >= 2 && idx <= 5;
          return (
            <g key={y}>
              {hasExclusion ? (
                <>
                  <rect x="16" y={y} width="118" height="7" rx="2" fill="#2B3342" />
                  <rect x="234" y={y} width="110" height="7" rx="2" fill="#2B3342" />
                </>
              ) : (
                <rect x="16" y={y} width="328" height="7" rx="2" fill="#2B3342" />
              )}
            </g>
          );
        })}
        <circle cx="184" cy="98" r="34" fill="#11151E" stroke="#2563EB" strokeWidth="1.5" />
        <text x="184" y="101" fill="#F4F1EA" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          OBSTÁCULO
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-auto rounded-lg bg-[#050608] border border-sky-500/30 p-3"
      role="img"
      aria-label="Esquema de tobera De Laval en Cold-Gas Lab 3D"
    >
      <text x="12" y="20" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="bold">
        EXPANSIÓN ISENTRÓPICA DE LAVAL (RK4)
      </text>
      <polygon points="136,74 330,30 330,158 136,114" fill="#38BDF8" fillOpacity="0.14" />
      <path
        d="M 28 46 L 136 74 L 324 34 M 28 142 L 136 114 L 324 154"
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="2"
      />
      <line x1="136" y1="34" x2="136" y2="154" stroke="#38BDF8" strokeDasharray="4 4" />
      <line x1="36" y1="94" x2="310" y2="94" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="136" y="168" fill="#9BA2B0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
        THROAT (M = 1.0) · N2 / He / Ar
      </text>
    </svg>
  );
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>('zenithpulse');

  const categories = [
    { id: 'all', label: 'Todos los Productos', badge: PRODUCTS_CATALOG.length },
    {
      id: 'Desktop',
      label: 'Escritorio Nativo',
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Desktop').length,
    },
    {
      id: 'Web & Simulation',
      label: 'Simulación & WebGL',
      icon: <Cpu className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Web & Simulation').length,
    },
    {
      id: 'Cloud',
      label: 'Servicios Cloud',
      icon: <Cloud className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Cloud').length,
    },
    {
      id: 'Developer Tools',
      label: 'Motores & DevTools',
      icon: <Code2 className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Developer Tools').length,
    },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((p) => p.category === selectedCategory);

  const getStatusBadge = (status: ProductDetail['status']) => {
    switch (status) {
      case 'Available':
        return <Badge variant="emerald">Disponible</Badge>;
      case 'Beta':
        return <Badge variant="amber">Beta Controlada</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  const getDomainColor = (slug: string) => {
    if (slug === 'zenithpulse') return 'text-domain-zenith border-amber-500/40';
    if (slug === 'alvryx-works') return 'text-domain-works border-emerald-500/40';
    if (slug === 'mcp') return 'text-blue-400 border-blue-500/40';
    if (slug === 'pretext') return 'text-accent border-accent/40';
    return 'text-domain-coldgas border-sky-500/40';
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECTION 1 (OBSIDIAN): CATALOG HEADER & INTERACTIVE DOSSIERS */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>PRODUCTS &amp; SERVICES · CATÁLOGO CORPORATIVO ALVRYX</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Productos, Servicios y Soluciones de ALVRYX
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Catálogo oficial de software e infraestructura desarrollado por <strong className="text-text-primary">ALVRYX</strong>. Cada solución cuenta con especificaciones de ingeniería rigurosas, requisitos de ejecución, estado operativo y acceso directo a su documentación o descarga.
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
              MOSTRANDO {filteredProducts.length} DE {PRODUCTS_CATALOG.length} PRODUCTOS
            </span>
          </div>

          {/* Product Dossiers */}
          <div className="space-y-8 py-10">
            {filteredProducts.map((product) => {
              const isExpanded = expandedSlug === product.slug;
              const domainClass = getDomainColor(product.slug);

              return (
                <SpotlightCard
                  key={product.id}
                  as="article"
                  className="rounded-xl border border-border surface-depth-dark p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left 4 Cols: Domain Schematic & Metadata */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className={`font-bold ${domainClass.split(' ')[0]}`}>
                        {product.category.toUpperCase()}
                      </span>
                      {getStatusBadge(product.status)}
                    </div>

                    <ProductSchematicPreview slug={product.slug} />

                    <div className="p-4 rounded-lg bg-background/80 border border-border font-mono text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-tertiary">VERSIÓN:</span>
                        <span className="text-text-primary font-semibold">{product.version}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-text-tertiary">COMPATIBILIDAD:</span>
                        <span className="text-text-secondary text-right">{product.compatibility}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-tertiary">FORMATO:</span>
                        <span className="text-text-primary">{product.sizeFormatted}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right 8 Cols: Narrative, Expandable Architecture Blueprint & Actions */}
                  <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                            <Link href={`/products/${product.slug}`} className="hover:underline">
                              {product.title}
                            </Link>
                          </h2>
                          <p className={`font-mono text-xs mt-1 ${domainClass.split(' ')[0]}`}>
                            {product.tagline}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? null : product.slug)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-elevated border border-border hover:border-border-bright font-mono text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Ocultar Requisitos' : 'Ver Características y Requisitos'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                        {product.description}
                      </p>

                      {/* 4 Highlights Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                        {product.highlights.map((h) => (
                          <div
                            key={h.label}
                            className="p-3 rounded-lg bg-background/80 border border-border"
                          >
                            <div className="font-mono text-[10px] text-text-tertiary uppercase">
                              {h.label}
                            </div>
                            <div className="font-mono text-sm font-bold text-text-primary mt-0.5">
                              {h.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Animated Expandable Capabilities, Requirements & SHA-256 Drawer */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-lg bg-background/90 border border-border space-y-2.5">
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary">
                                    CARACTERÍSTICAS VERIFICABLES
                                  </div>
                                  <ul className="space-y-2">
                                    {product.features.map((feat, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-2 text-xs text-text-secondary"
                                      >
                                        <CheckCircle2
                                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                            domainClass.split(' ')[0]
                                          }`}
                                        />
                                        <span>{feat}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="p-4 rounded-lg bg-background/90 border border-border space-y-2.5">
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary">
                                    REQUISITOS Y COMPATIBILIDAD
                                  </div>
                                  <ul className="space-y-2">
                                    {product.requirements.map((req, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-2 text-xs text-text-secondary"
                                      >
                                        <span className="font-mono text-accent">·</span>
                                        <span>{req}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {product.sha256 && (
                                <div className="p-3 rounded-lg bg-background border border-border font-mono text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    <span>SHA-256:</span>
                                  </span>
                                  <span className="text-text-secondary truncate">
                                    {product.sha256}
                                  </span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <Link href={`/products/${product.slug}`}>
                          <Button
                            variant="primary"
                            rightIcon={<ArrowRight className="w-4 h-4" />}
                          >
                            Abrir Página del Producto
                          </Button>
                        </Link>

                        {product.downloadAvailable ? (
                          <a href={`/api/download/${product.slug}`}>
                            <Button
                              variant="secondary"
                              leftIcon={<Download className="w-4 h-4 text-domain-coldgas" />}
                            >
                              Descargar ZIP ({product.sizeFormatted})
                            </Button>
                          </a>
                        ) : product.externalUrl ? (
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              variant="secondary"
                              rightIcon={<ArrowUpRight className="w-4 h-4 text-domain-works" />}
                            >
                              Abrir en Render Cloud
                            </Button>
                          </a>
                        ) : product.slug === 'pretext' ? (
                          <Link href="/projects/pretext-userland-layout">
                            <Button variant="secondary">
                              Probar en Laboratorio
                            </Button>
                          </Link>
                        ) : (
                          <Button
                            variant="outline"
                            disabled
                            leftIcon={<Lock className="w-3.5 h-3.5 text-amber-400" />}
                          >
                            Build Debug Resguardada
                          </Button>
                        )}

                        {product.docSlug && (
                          <Link
                            href={`/docs/${product.docSlug}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-mono text-text-secondary hover:text-text-primary transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-accent" />
                            <span>Documentación</span>
                          </Link>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {product.techStack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-background border border-border font-mono text-[10px] text-text-tertiary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* SECTION 2 (ARCHITECTURAL IVORY #F4F1EA): SYSTEM ARCHITECTURE MATRIX */}
        <section className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B4E36] font-bold">
                  MATRIZ DE DISTRIBUCIÓN Y VERIFICACIÓN
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ink-primary tracking-tight">
                  Diferencia entre Productos, Proyectos y Servicios en ALVRYX
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  En <strong>Products</strong> se agrupan las herramientas y sistemas con propósito operativo definido, mientras que en <strong>Projects</strong> puedes explorar los experimentos e investigaciones técnicas por separado.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/projects">
                  <Button variant="outline" className="border-border-stone text-ink-primary">
                    Explorar Proyectos (/projects)
                  </Button>
                </Link>
                <Link href="/downloads#verifier">
                  <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Centro de Descargas
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-2.5 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-[#9B4E36] font-bold">
                  <span>01 · DESKTOP</span>
                  <Radio className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">ZenithPulse</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Windows x64 (.NET 8 / WinUI 3) con captura WASAPI y espectrograma FFT. Beta controlada con hash SHA-256 registrado.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-2.5 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-sky-700 font-bold">
                  <span>02 · WEBGL ZIP</span>
                  <Gauge className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">Cold-Gas Lab 3D</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Simulador De Laval y dinámica orbital RK4 en paquete ZIP descargable de 209.9 KB listo para uso offline.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-2.5 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-emerald-700 font-bold">
                  <span>03 · CLOUD LIVE</span>
                  <Cloud className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">Alvryx Works</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Microservicio en línea sobre Render Cloud con supervisión de salud y webhooks firmados HMAC-SHA256.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-2.5 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-[#9B4E36] font-bold">
                  <span>04 · RUNTIME ENGINE</span>
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">Pretext Engine</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Módulo experimental de medición tipográfica en Canvas 2D con flujo alrededor de obstáculos sin reflujo DOM.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
