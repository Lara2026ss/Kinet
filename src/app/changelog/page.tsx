'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CHANGELOG_FEED, ChangelogEntry } from '@/data/ecosystemData';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import { CheckCircle2, History, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ChangelogPage() {
  const [selectedType, setSelectedType] = useState<string>('all');

  const types = [
    { id: 'all', label: 'Todas las Versiones', badge: CHANGELOG_FEED.length },
    { id: 'Major Release', label: 'Lanzamientos Mayores', badge: 1 },
    { id: 'Security & Infrastructure', label: 'Seguridad & Reglas', badge: 1 },
    { id: 'Engineering Update', label: 'Actualizaciones Cloud', badge: 1 },
  ];

  const filteredEntries =
    selectedType === 'all'
      ? CHANGELOG_FEED
      : CHANGELOG_FEED.filter((e) => e.type === selectedType);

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
            <span className="w-2 h-2 rounded-full bg-surface-ivory" />
            <span>05 // HISTORIAL INMUTABLE DE PUBLICACIONES</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
            Registro Técnico de Versiones (Changelog)
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Cronología verificada de lanzamientos de plataforma, auditorías de seguridad en reglas Firestore/Storage y despliegues de servicios de <strong className="text-text-primary">Alvryx</strong>.
          </p>
        </div>

        <div className="py-8 flex flex-wrap items-center justify-between gap-4 border-b border-border">
          <Tabs
            tabs={types}
            activeId={selectedType}
            onChange={setSelectedType}
          />
          <span className="font-mono text-xs text-text-tertiary">
            REGISTROS ENCONTRADOS: {filteredEntries.length}
          </span>
        </div>

        <div className="space-y-8 py-10">
          {filteredEntries.map((entry, idx) => (
            <SpotlightCard
              key={entry.version}
              as="article"
              className="p-6 sm:p-10 rounded-xl border border-border surface-depth-dark grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-3 space-y-3 border-l-2 border-surface-ivory pl-4">
                <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                  <History className="w-3.5 h-3.5 text-accent" />
                  <span>RELEASE 0{CHANGELOG_FEED.length - idx}</span>
                </div>
                <div className="font-display text-3xl font-bold text-text-primary">
                  {entry.version}
                </div>
                <div className="font-mono text-xs text-text-tertiary">{entry.date}</div>
                <div className="pt-1">
                  <Badge variant={getBadgeVariant(entry.type)}>{entry.type}</Badge>
                </div>
              </div>

              <div className="lg:col-span-9 space-y-5">
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  {entry.title}
                </h2>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {entry.summary}
                </p>

                <div className="p-5 rounded-lg bg-background border border-border space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                    CAMBIOS Y VERIFICACIONES DE INGENIERÍA
                  </div>
                  <ul className="space-y-2.5">
                    {entry.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-6 p-6 rounded-xl bg-surface-ivory text-ink-primary border border-border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono text-ink-secondary">
            <ShieldCheck className="w-4 h-4 text-[#9B4E36] shrink-0" />
            <span>Todos los artefactos publicados mantienen su hash SHA-256 inmutable en el Centro de Descargas.</span>
          </div>
          <Link
            href="/downloads"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#9B4E36] hover:underline"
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
