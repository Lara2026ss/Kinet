'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CHANGELOG_FEED, ChangelogEntry } from '@/data/ecosystemData';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import { CheckCircle2, History, ShieldCheck, ArrowRight, Wrench, Sparkles } from 'lucide-react';

export default function ChangelogPage() {
  const [selectedProduct, setSelectedProduct] = useState<string>('all');

  const productTabs = [
    { id: 'all', label: 'Todo el Ecosistema', badge: CHANGELOG_FEED.length },
    {
      id: 'ALVRYX Platform',
      label: 'ALVRYX Platform',
      badge: CHANGELOG_FEED.filter((e) => e.product === 'ALVRYX Platform').length,
    },
    {
      id: 'ZenithPulse',
      label: 'ZenithPulse',
      badge: CHANGELOG_FEED.filter((e) => e.product === 'ZenithPulse').length,
    },
    {
      id: 'Cold-Gas Lab 3D',
      label: 'Cold-Gas Lab 3D',
      badge: CHANGELOG_FEED.filter((e) => e.product === 'Cold-Gas Lab 3D').length,
    },
    {
      id: 'Alvryx Works',
      label: 'Alvryx Works',
      badge: CHANGELOG_FEED.filter((e) => e.product === 'Alvryx Works').length,
    },
  ];

  const filteredEntries =
    selectedProduct === 'all'
      ? CHANGELOG_FEED
      : CHANGELOG_FEED.filter((e) => e.product === selectedProduct);

  const getBadgeVariant = (type: ChangelogEntry['type']) => {
    switch (type) {
      case 'Major Release':
        return 'amber';
      case 'Security & Infrastructure':
        return 'emerald';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
        <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span>HISTORIAL VERIFICADO DE VERSIONES Y ACTUALIZACIONES</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
            Registro Técnico de Versiones (Changelog)
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Cronología verificada de lanzamientos de los productos, servicios MCP e infraestructura de <strong className="text-text-primary">ALVRYX</strong>: mejoras, correcciones, cambios de arquitectura y notas de compatibilidad.
          </p>
        </div>

        <div className="py-8 flex flex-wrap items-center justify-between gap-4 border-b border-border">
          <Tabs
            tabs={productTabs}
            activeId={selectedProduct}
            onChange={setSelectedProduct}
          />
          <span className="font-mono text-xs text-text-tertiary">
            VERSIONES MOSTRADAS: {filteredEntries.length}
          </span>
        </div>

        <div className="space-y-8 py-10">
          {filteredEntries.map((entry, idx) => (
            <SpotlightCard
              key={entry.version}
              as="article"
              className="p-6 sm:p-10 rounded-xl border border-border surface-depth-dark grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-3 space-y-3 border-l-2 border-accent pl-4">
                <div className="flex items-center gap-2 font-mono text-xs text-accent font-semibold">
                  <History className="w-3.5 h-3.5" />
                  <span>{entry.product}</span>
                </div>
                <div className="font-display text-3xl font-bold text-text-primary">
                  {entry.version}
                </div>
                <div className="font-mono text-xs text-text-tertiary">
                  Publicado: {entry.date} · Registro #{CHANGELOG_FEED.length - idx}
                </div>
                <div className="pt-1">
                  <Badge variant={getBadgeVariant(entry.type)}>{entry.type}</Badge>
                </div>
                <div className="pt-2 font-mono text-[11px] text-text-secondary">
                  <span className="text-text-tertiary block uppercase">Compatibilidad:</span>
                  <span>{entry.compatibility}</span>
                </div>
              </div>

              <div className="lg:col-span-9 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-text-primary">
                    {entry.title}
                  </h2>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mt-2">
                    {entry.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Changes */}
                  <div className="p-4 rounded-lg bg-background border border-border space-y-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Nuevos Cambios</span>
                    </div>
                    <ul className="space-y-2">
                      {entry.changes.map((c, i) => (
                        <li key={i} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                          <span className="text-accent font-bold">·</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div className="p-4 rounded-lg bg-background border border-border space-y-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mejoras</span>
                    </div>
                    <ul className="space-y-2">
                      {entry.improvements.map((imp, i) => (
                        <li key={i} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                          <span className="text-emerald-400 font-bold">·</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fixes */}
                  <div className="p-4 rounded-lg bg-background border border-border space-y-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>Correcciones</span>
                    </div>
                    <ul className="space-y-2">
                      {entry.fixes.map((fix, i) => (
                        <li key={i} className="text-xs text-text-secondary leading-relaxed flex items-start gap-2">
                          <span className="text-sky-400 font-bold">·</span>
                          <span>{fix}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-6 p-6 rounded-xl bg-surface-ivory text-ink-primary border border-border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono text-ink-secondary">
            <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span>Todos los artefactos publicados mantienen su hash SHA-256 inmutable en el Centro de Descargas.</span>
          </div>
          <Link
            href="/downloads"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#1D4ED8] hover:underline"
          >
            <span>Ir al Centro de Descargas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
