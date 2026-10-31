'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DOCS_ARTICLES } from '@/data/ecosystemData';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Search,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';

export default function DocsIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Todas las Guías', badge: DOCS_ARTICLES.length },
    { id: 'Primeros Pasos', label: 'Primeros Pasos', badge: 1 },
    { id: 'Seguridad & Criptografía', label: 'Seguridad & SHA-256', badge: 1 },
    { id: 'Productos', label: 'Arquitectura de Productos', badge: 2 },
  ];

  const filteredDocs = DOCS_ARTICLES.filter((doc) => {
    const matchesCat = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesQuery =
      !searchQuery.trim() ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* TOP HEADER (OBSIDIAN) */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-surface-ivory" />
              <span>04 // DOCUMENTACIÓN EDITORIAL Y ESPECIFICACIONES</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Manuales Técnicos y Guías del Ecosistema
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Especificaciones de ingeniería sobre verificación criptográfica SHA-256, arquitectura de audio WASAPI en WinUI 3, modelos aerotermodinámicos De Laval y principios de <strong className="text-text-primary">Alvryx</strong>.
            </p>
          </div>

          <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border">
            <Tabs
              tabs={categories}
              activeId={selectedCategory}
              onChange={setSelectedCategory}
            />

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar manuales..."
                aria-label="Filtrar manuales de documentación"
                className="w-full pl-10 pr-4 py-2 rounded-md bg-surface border border-border text-xs font-mono text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-bright"
              />
            </div>
          </div>

          {/* Editorial Documentation List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
            {filteredDocs.map((article, idx) => (
              <Link
                key={article.slug}
                href={`/docs/${article.slug}`}
                className="group block h-full"
              >
                <SpotlightCard
                  as="article"
                  className="h-full rounded-xl border border-border surface-depth-dark p-6 sm:p-8 flex flex-col justify-between hover:border-border-bright transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-domain-coldgas font-semibold">
                        DOC-0{idx + 1} // {article.category.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-text-tertiary">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{article.readingTime}</span>
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-text-primary group-hover:text-white transition-colors">
                      {article.title}
                    </h2>

                    <p className="text-sm text-text-secondary leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border flex items-center justify-between font-mono text-xs text-text-primary group-hover:text-domain-coldgas">
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Abrir Especificación Técnica</span>
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </div>

        {/* EDITORIAL IVORY SUPPORT STRIP */}
        <section className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-x border-border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[#9B4E36] uppercase font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>ASISTENCIA DE INGENIERÍA</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-primary">
                ¿Necesitas una aclaración técnica adicional?
              </h3>
              <p className="text-sm text-ink-secondary">
                Contacta directamente con el canal de soporte técnico para consultas de integración, validación de firmas o reporte de anomalías.
              </p>
            </div>

            <Link href="/support">
              <Button
                variant="dark"
                leftIcon={<LifeBuoy className="w-4 h-4 text-accent" />}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Abrir Ticket de Soporte
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
