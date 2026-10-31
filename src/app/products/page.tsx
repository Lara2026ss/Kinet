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
          SYS-01 // WASAPI LOOPBACK → 2048-BIN FFT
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
          SYS-02 // RENDER CLOUD MICROSERVICE NODE
        </text>
        <rect x="24" y="54" width="92" height="72" rx="6" fill="#11151E" stroke="#2E3646" />
        <text x="70" y="88" fill="#F4F2ED" fontSize="9" fontFamily="monospace" textAnchor="middle">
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
          fill="#F4F2ED"
          fontSize="10"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
        >
          ALVRYX WORKS
        </text>
        <text x="200" y="102" fill="#10B981" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          24ms RESPONSE
        </text>

        <line x1="252" y1="90" x2="280" y2="90" stroke="#10B981" strokeWidth="1.5" />
        <circle cx="310" cy="90" r="22" fill="#11151E" stroke="#10B981" />
        <text x="310" y="93" fill="#10B981" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          LIVE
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
        SYS-03 // DE LAVAL ISENTROPIC EXPANSION (RK4)
      </text>
      <polygon points="136,74 330,30 330,158 136,114" fill="#38BDF8" fillOpacity="0.14" />
      <path
        d="M 28 46 L 136 74 L 324 34 M 28 142 L 136 114 L 324 154"
        fill="none"
        stroke="#F4F2ED"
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
    { id: 'all', label: 'Todos los Sistemas', badge: PRODUCTS_CATALOG.length },
    {
      id: 'Desktop',
      label: 'Escritorio Nativo',
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Desktop').length,
    },
    {
      id: 'Cloud',
      label: 'Servicios Cloud',
      icon: <Cloud className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Cloud').length,
    },
    {
      id: 'Web & Simulation',
      label: 'Simulación & WebGL',
      icon: <Cpu className="w-3.5 h-3.5" />,
      badge: PRODUCTS_CATALOG.filter((p) => p.category === 'Web & Simulation').length,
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
              <span className="w-2 h-2 rounded-full bg-surface-ivory" />
              <span>01 // CATÁLOGO OFICIAL DE SOFTWARE</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Objetos Digitales y Sistemas del Ecosistema
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Cada sistema desarrollado por <strong className="text-text-primary">Alvryx</strong> posee su propia arquitectura de ejecución, firma visual de dominio, requisitos verificables y suma criptográfica SHA-256.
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
              MOSTRANDO {filteredProducts.length} DE {PRODUCTS_CATALOG.length} SISTEMAS
            </span>
          </div>

          {/* Product Dossiers with Expandable Technical Specs & Physical Tilt */}
          <div className="space-y-8 py-10">
            {filteredProducts.map((product, index) => {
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
                        SYS-0{index + 1} · {product.category.toUpperCase()}
                      </span>
                      {getStatusBadge(product.status)}
                    </div>

                    <ProductSchematicPreview slug={product.slug} />

                    <div className="p-4 rounded-lg bg-background/80 border border-border font-mono text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-tertiary">VERSIÓN:</span>
                        <span className="text-text-primary font-semibold">{product.version}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-tertiary">ARQUITECTURA:</span>
                        <span className="text-text-secondary text-right">{product.architecture}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-tertiary">FORMATO / PESO:</span>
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
                            {product.title}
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-elevated border border-border hover:border-border-bright font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
                        >
                          <span>{isExpanded ? 'Contraer Especificación' : 'Expandir Especificación'}</span>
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

                      {/* Animated Expandable Capabilities & SHA-256 Drawer */}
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
                              <div className="p-4 rounded-lg bg-background/90 border border-border space-y-2.5">
                                <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary">
                                  CAPACIDADES DE INGENIERÍA VERIFICADAS
                                </div>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                            Abrir Ficha de Producto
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
                        ) : (
                          <Button
                            variant="outline"
                            disabled
                            leftIcon={<Lock className="w-3.5 h-3.5 text-amber-400" />}
                          >
                            Build Debug Resguardada
                          </Button>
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
                  02 // MATRIZ DE DISTRIBUCIÓN Y VERIFICACIÓN
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ink-primary tracking-tight">
                  Comparativa Técnica de Entornos de Ejecución
                </h2>
              </div>
              <Link href="/downloads#verifier">
                <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Ir al Verificador SHA-256
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-3 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-[#9B4E36] font-bold">
                  <span>01 · DESKTOP NATIVE</span>
                  <Radio className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-primary">ZenithPulse</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Ejecución en Windows x64 con WASAPI Loopback exclusivo y DirectX Composition. Binario actual en fase Pre-Release protegida.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-3 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-emerald-700 font-bold">
                  <span>02 · CLOUD LIVE</span>
                  <Cloud className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-primary">Alvryx Works</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Desplegado de forma continua en Render Cloud con respuesta promedio de 24ms y webhooks firmados mediante HMAC-SHA256.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-surface-alabaster border border-border-stone space-y-3 shadow-editorial-light">
                <div className="flex items-center justify-between font-mono text-xs text-sky-700 font-bold">
                  <span>03 · WEBGL PORTABLE</span>
                  <Gauge className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-primary">Cold-Gas Lab 3D</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Paquete ZIP verificable de 209.9 KB con simulador De Laval e integrador orbital Runge-Kutta de 4to orden listo para uso offline.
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
