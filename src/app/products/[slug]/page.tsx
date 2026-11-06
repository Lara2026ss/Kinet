'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  ShieldCheck,
  Lock,
  Check,
  Copy,
  Cpu,
  Terminal,
  CheckCircle2,
  BookOpen,
  Sliders,
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const product = PRODUCTS_CATALOG.find((p) => p.slug === slug);
  const [copiedHash, setCopiedHash] = useState(false);
  const [simParam, setSimParam] = useState<number>(14);
  const { addToast } = useToast();

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-text-primary">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-24 text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Producto no encontrado</h1>
          <p className="text-text-secondary text-sm">
            El identificador solicitado no existe en el catálogo oficial de ALVRYX.
          </p>
          <Link href="/products">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Volver al Catálogo de Productos
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const domainColor =
    product.slug === 'zenithpulse'
      ? '#E58E3C'
      : product.slug === 'alvryx-works'
      ? '#10B981'
      : product.slug === 'mcp'
      ? '#3B82F6'
      : product.slug === 'pretext'
      ? '#2563EB'
      : '#38BDF8';

  const handleCopyHash = () => {
    if (!product.sha256) return;
    navigator.clipboard.writeText(product.sha256);
    setCopiedHash(true);
    addToast({
      type: 'success',
      title: 'Checksum SHA-256 copiado',
      description: `${product.sha256.slice(0, 24)}... copiado al portapapeles.`,
    });
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* TOP DARK ARCHITECTURAL DOSSIER */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
          {/* Breadcrumb */}
          <div className="pb-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono">
              <Link href="/" className="text-text-tertiary hover:text-text-primary">
                Home
              </Link>
              <span className="text-text-tertiary">/</span>
              <Link href="/products" className="text-text-secondary hover:text-text-primary">
                Products
              </Link>
              <span className="text-text-tertiary">/</span>
              <span className="text-text-primary font-semibold">{product.title}</span>
            </nav>
            <span className="font-mono text-xs text-text-tertiary">
              PRODUCT DOSSIER · {product.slug.toUpperCase()}
            </span>
          </div>

          {/* Main Header & Live Interactive Module */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border py-10 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-mono text-xs uppercase tracking-widest font-bold"
                  style={{ color: domainColor }}
                >
                  {product.category}
                </span>
                <span className="text-text-tertiary">·</span>
                <span className="font-mono text-xs text-text-secondary">v{product.version}</span>
                <Badge
                  variant={
                    product.status === 'Available'
                      ? 'emerald'
                      : product.status === 'Beta'
                      ? 'amber'
                      : 'neutral'
                  }
                >
                  {product.status === 'Available'
                    ? 'Disponible'
                    : product.status === 'Beta'
                    ? 'Beta Controlada'
                    : product.status}
                </Badge>
              </div>

              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
                  {product.title}
                </h1>
                <p className="font-mono text-sm mt-2" style={{ color: domainColor }}>
                  {product.tagline}
                </p>
              </div>

              <p className="text-base text-text-secondary leading-relaxed max-w-3xl">
                {product.description}
              </p>

              {/* Primary Actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {product.downloadAvailable ? (
                  <a href={`/api/download/${product.slug}`}>
                    <Button
                      variant="primary"
                      size="lg"
                      leftIcon={<Download className="w-4 h-4" />}
                    >
                      Descargar Paquete Verificado ({product.sizeFormatted})
                    </Button>
                  </a>
                ) : product.externalUrl ? (
                  <a href={product.externalUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="primary"
                      size="lg"
                      rightIcon={<ExternalLink className="w-4 h-4" />}
                    >
                      Abrir Plataforma en Render Cloud
                    </Button>
                  </a>
                ) : product.slug === 'pretext' ? (
                  <a href="#pretext-live-demo">
                    <Button
                      variant="primary"
                      size="lg"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Ejecutar Demostración Interactiva
                    </Button>
                  </a>
                ) : (
                  <Button
                    variant="secondary"
                    size="lg"
                    disabled
                    leftIcon={<Lock className="w-4 h-4 text-amber-400" />}
                  >
                    Descarga Resguardada (Build Debug)
                  </Button>
                )}

                {product.docSlug && (
                  <Link href={`/docs/${product.docSlug}`}>
                    <Button
                      variant="secondary"
                      size="lg"
                      leftIcon={<BookOpen className="w-4 h-4 text-accent" />}
                    >
                      Leer Documentación
                    </Button>
                  </Link>
                )}

                <Link href="/support">
                  <Button variant="outline" size="lg">
                    Soporte Técnico
                  </Button>
                </Link>
              </div>

              {!product.downloadAvailable && product.downloadStateNotice && (
                <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/30 flex items-start gap-3">
                  <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-200/90 leading-relaxed">
                    <strong className="font-semibold block text-amber-300 mb-0.5">
                      Estado Real de Distribución:
                    </strong>
                    {product.downloadStateNotice}
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Cols: Interactive Domain Telemetry Card */}
            <div className="lg:col-span-5 rounded-xl surface-depth-dark border border-border p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider border-b border-border pb-3">
                  <span style={{ color: domainColor }} className="font-bold">
                    ESPECIFICACIÓN OPERATIVA
                  </span>
                  <span className="text-text-tertiary">{product.releaseDate}</span>
                </div>

                {/* Interactive Parameter Preview */}
                <div className="p-4 rounded-lg bg-[#050608] border border-border space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-text-secondary">
                      <Sliders className="w-3.5 h-3.5" style={{ color: domainColor }} />
                      <span>RESPUESTA PARAMÉTRICA</span>
                    </span>
                    <span style={{ color: domainColor }} className="font-bold">
                      NIVEL {simParam}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={28}
                    value={simParam}
                    onChange={(e) => setSimParam(Number(e.target.value))}
                    aria-label="Ajustar parámetro de simulación visual"
                    className="w-full cursor-pointer h-1.5"
                    style={{ accentColor: domainColor }}
                  />
                  <svg viewBox="0 0 320 70" className="w-full h-auto">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const h = Math.max(
                        8,
                        Math.min(60, Math.round(Math.sin((i + simParam) * 0.45) * 24 + 32))
                      );
                      return (
                        <rect
                          key={i}
                          x={8 + i * 13}
                          y={64 - h}
                          width="8"
                          height={h}
                          rx="1.5"
                          fill={i % 3 === 0 ? domainColor : '#252C3B'}
                        />
                      );
                    })}
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {product.highlights.map((h) => (
                    <div key={h.label} className="p-3 rounded-lg bg-background border border-border">
                      <span className="font-mono text-[10px] text-text-tertiary uppercase block">
                        {h.label}
                      </span>
                      <span className="font-mono text-sm font-bold text-text-primary mt-0.5 block">
                        {h.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-background border border-border font-mono text-xs flex items-center justify-between">
                <span className="text-text-tertiary">COMPATIBILIDAD:</span>
                <span className="text-text-primary">{product.compatibility}</span>
              </div>
            </div>
          </div>
        </div>

        {/* LIVE EMBEDDED DEMO FOR PRETEXT WHEN ON /products/pretext */}
        {product.slug === 'pretext' && (
          <section
            id="pretext-live-demo"
            className="w-full bg-surface-stone text-ink-primary border-b border-border-stone"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-x border-border-stone space-y-8">
              <div className="space-y-2 max-w-3xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#9B4E36] font-bold">
                  EJECUCIÓN EN TIEMPO REAL
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ink-primary">
                  Banco de Pruebas del Motor Tipográfico Pretext
                </h2>
                <p className="text-sm text-ink-secondary">
                  Mueve el cursor o arrastra sobre el lienzo editorial para recalcular los saltos de línea alrededor del núcleo de exclusión sin provocar reflujos del DOM.
                </p>
              </div>
              <PretextEditorialEngine />
            </div>
          </section>
        )}

        {/* EDITORIAL IVORY SECTION (#F4F1EA): CAPABILITIES, REQUIREMENTS, STACK & CRYPTOGRAPHIC MANIFEST */}
        <section className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-x border-border-stone space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-6 shadow-editorial-light">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold">
                    <Cpu className="w-4 h-4" />
                    <span>CARACTERÍSTICAS VERIFICADAS</span>
                  </div>
                  <ul className="space-y-3">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-ink-secondary">
                        <CheckCircle2 className="w-4 h-4 text-[#9B4E36] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-border-stone space-y-3">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold">
                    REQUISITOS DEL SISTEMA
                  </div>
                  <ul className="space-y-2">
                    {product.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-ink-secondary">
                        <span className="font-mono font-bold text-[#9B4E36]">0{idx + 1}</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone flex flex-col justify-between space-y-6 shadow-editorial-light">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#9B4E36] font-bold">
                    <Terminal className="w-4 h-4" />
                    <span>STACK TÉCNICO &amp; ARQUITECTURA</span>
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Arquitectura objetivo:{' '}
                    <strong className="text-ink-primary">{product.architecture}</strong>
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded bg-surface-ivory border border-border-stone text-xs font-mono text-ink-primary font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {product.sha256 && (
                  <div className="pt-6 border-t border-border-stone space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>CHECKSUM OFICIAL SHA-256</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyHash}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-ink-primary text-surface-ivory text-xs font-mono hover:bg-ink-secondary transition-colors cursor-pointer"
                      >
                        {copiedHash ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar Hash</span>
                          </>
                        )}
                      </button>
                    </div>
                    <code className="block p-3 rounded bg-surface-ivory border border-border-stone font-mono text-xs text-ink-secondary break-all select-all">
                      {product.sha256}
                    </code>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
