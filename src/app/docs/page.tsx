'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DOCS_ARTICLES, PRODUCTS_CATALOG } from '@/data/ecosystemData';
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
  Layers,
  HelpCircle,
} from 'lucide-react';

export default function DocsIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Todas las Guías', badge: DOCS_ARTICLES.length },
    { id: 'Primeros Pasos', label: 'Primeros Pasos', badge: 1 },
    { id: 'Seguridad & Criptografía', label: 'Seguridad & SHA-256', badge: 1 },
    { id: 'Productos', label: 'Productos', badge: 2 },
    { id: 'Infraestructura', label: 'Infraestructura', badge: 1 },
  ];

  const productFilters = [
    'all',
    'ALVRYX Platform',
    'ALVRYX MCP Suite',
    'ZenithPulse',
    'Cold-Gas Lab 3D',
    'Pretext',
  ];

  const filteredDocs = DOCS_ARTICLES.filter((doc) => {
    const matchesCat = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesProd = selectedProduct === 'all' || doc.product === selectedProduct;
    const matchesQuery =
      !searchQuery.trim() ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.product.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesProd && matchesQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* TOP HEADER (OBSIDIAN) */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>DOCUMENTATION · BASE DE CONOCIMIENTO TÉCNICO ALVRYX</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Documentación, Guías y Referencias de ALVRYX
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Consulta guías de despliegue, protocolos de verificación criptográfica SHA-256, contratos de integración de <strong className="text-text-primary">ALVRYX MCP Suite</strong>, arquitectura de productos (<strong className="text-text-primary">ZenithPulse</strong>, <strong className="text-text-primary">Cold-Gas Lab 3D</strong>, <strong className="text-text-primary">Pretext</strong>) y especificaciones técnicas de ingeniería.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border">
            <Tabs
              tabs={categories}
              activeId={selectedCategory}
              onChange={setSelectedCategory}
            />

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por producto, tema o comando..."
                aria-label="Buscar en la documentación"
                className="w-full pl-10 pr-4 py-2 rounded-md bg-surface border border-border text-xs font-mono text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-bright"
              />
            </div>
          </div>

          {/* Main Documentation Workspace: Sidebar by Product + Articles List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10">
            {/* Left Sidebar (3 Cols): Product Navigation & Quick References */}
            <aside className="lg:col-span-3 space-y-6">
              <div className="p-5 rounded-xl bg-surface/80 border border-border space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary font-bold flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  <span>FILTRAR POR PRODUCTO</span>
                </div>
                <div className="space-y-1">
                  {productFilters.map((prod) => {
                    const active = selectedProduct === prod;
                    return (
                      <button
                        key={prod}
                        type="button"
                        onClick={() => setSelectedProduct(prod)}
                        className={`w-full text-left px-3 py-2 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-surface-ivory text-[#08080B] font-semibold'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                        }`}
                      >
                        {prod === 'all' ? 'Todos los Productos' : prod}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-surface/80 border border-border space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary font-bold flex items-center gap-2">
                  <HelpCircle className="w-3.5 h-3.5 text-domain-coldgas" />
                  <span>ACCESOS RÁPIDOS</span>
                </div>
                <ul className="space-y-2 text-xs font-mono text-text-secondary">
                  <li>
                    <Link href="/downloads#verifier" className="hover:text-text-primary block">
                      → Verificador SHA-256 Local
                    </Link>
                  </li>
                  <li>
                    <Link href="/support" className="hover:text-text-primary block">
                      → Preguntas Frecuentes (FAQ)
                    </Link>
                  </li>
                  <li>
                    <Link href="/changelog" className="hover:text-text-primary block">
                      → Historial de Versiones
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Content (9 Cols): Articles & Product Guides */}
            <div className="lg:col-span-9 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDocs.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/docs/${article.slug}`}
                    className="group block h-full"
                  >
                    <SpotlightCard
                      as="article"
                      className="h-full rounded-xl border border-border surface-depth-dark p-6 sm:p-7 flex flex-col justify-between hover:border-border-bright transition-all"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-accent font-semibold">
                            {article.product}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-text-tertiary">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{article.readingTime}</span>
                          </span>
                        </div>

                        <div className="font-mono text-[10px] uppercase tracking-wider text-domain-coldgas">
                          {article.category}
                        </div>

                        <h2 className="font-display text-xl font-bold text-text-primary group-hover:text-white transition-colors">
                          {article.title}
                        </h2>

                        <p className="text-sm text-text-secondary leading-relaxed">
                          {article.summary}
                        </p>
                      </div>

                      <div className="pt-5 mt-5 border-t border-border flex items-center justify-between font-mono text-xs text-text-primary group-hover:text-accent">
                        <span className="inline-flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Leer Artículo</span>
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </SpotlightCard>
                  </Link>
                ))}
              </div>

              {/* Quick Product Technical References */}
              <div className="p-6 rounded-xl bg-surface/60 border border-border space-y-4">
                <div className="font-mono text-xs uppercase tracking-wider text-text-secondary font-semibold">
                  FICHAS DE INSTALACIÓN Y REQUISITOS POR PRODUCTO
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {PRODUCTS_CATALOG.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/products/${prod.slug}`}
                      className="p-3.5 rounded-lg bg-background border border-border hover:border-accent/50 transition-colors space-y-1"
                    >
                      <div className="font-display text-sm font-bold text-text-primary">
                        {prod.title}
                      </div>
                      <div className="font-mono text-[10px] text-text-tertiary">
                        v{prod.version} · {prod.compatibility}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EDITORIAL IVORY SUPPORT STRIP */}
        <section className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-x border-border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[#1D4ED8] uppercase font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>SOPORTE Y RESOLUCIÓN DE DUDAS</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-primary">
                ¿Necesitas asistencia sobre un producto o suma SHA-256?
              </h3>
              <p className="text-sm text-ink-secondary">
                Accede al Centro de Soporte para consultar guías de resolución o enviar una consulta técnica.
              </p>
            </div>

            <Link href="/support">
              <Button
                variant="dark"
                leftIcon={<LifeBuoy className="w-4 h-4 text-accent" />}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Ir a Soporte (/support)
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
