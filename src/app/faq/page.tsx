'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

interface FAQItem {
  q: string;
  a: string;
  category: 'Arquitectura' | 'Seguridad & Cripto' | 'Productos' | 'Cuentas & API';
}

const FAQS: FAQItem[] = [
  {
    category: 'Arquitectura',
    q: '¿Qué es ALVRYX y cómo se estructura su plataforma?',
    a: 'ALVRYX es la marca de este sitio y del software que aparece en el catálogo. La existencia de una ficha no acredita por sí sola que un producto esté publicado ni que sus capacidades hayan sido verificadas.',
  },
  {
    category: 'Seguridad & Cripto',
    q: '¿Cómo verifico la integridad de los paquetes descargados?',
    a: 'El repositorio incluye un ZIP de Cold-Gas Lab. En Windows puedes calcular su hash con `Get-FileHash -Algorithm SHA256 <archivo.zip>` o usar el calculador local en /downloads. Un hash permite comparar archivos, pero no es una firma ni certifica el editor.',
  },
  {
    category: 'Productos',
    q: '¿Está disponible ZenithPulse?',
    a: 'No se encontró código fuente ni un paquete de ZenithPulse en este repositorio. Las especificaciones y la disponibilidad no se han verificado.',
  },
  {
    category: 'Productos',
    q: '¿Qué contiene el ZIP de Cold-Gas Lab?',
    a: 'El archivo incluye una aplicación compilada y fuentes. No se ha comprobado aquí que todas sus funciones operen sin conexión ni la compatibilidad con cada navegador.',
  },
  {
    category: 'Cuentas & API',
    q: '¿Puedo crear una cuenta persistente?',
    a: 'El sitio tiene un flujo de cuenta que almacena usuarios y sesiones en memoria del proceso. No está conectado a Firebase Authentication y no conserva datos al reiniciar.',
  },
  {
    category: 'Seguridad & Cripto',
    q: '¿Qué política de privacidad y cookies aplica en ALVRYX?',
    a: 'El aviso de privacidad está pendiente. Los datos del operador, las prácticas completas de datos, la retención y las jurisdicciones deben confirmarse antes de publicar una política final.',
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ['all', 'Arquitectura', 'Seguridad & Cripto', 'Productos', 'Cuentas & API'];

  const filtered = FAQS.filter((f) => {
    const matchesCategory = activeCategory === 'all' || f.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      f.q.toLowerCase().includes(q) ||
      f.a.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-border">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-accent/30 bg-accent/10 font-mono text-xs uppercase text-accent mb-3">
              <EcosystemIcon name="docs" size={14} accentColor="#E07A5F" />
              <span>PREGUNTAS FRECUENTES // ALVRYX</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Preguntas Frecuentes de Ingeniería
            </h1>
            <p className="mt-2 text-xs sm:text-base text-text-secondary leading-relaxed">
              Respuestas verificadas sobre la plataforma corporativa de ALVRYX, validación de binarios SHA-256 y estándares de seguridad.
            </p>
          </div>

          {/* BUSCADOR EN TIEMPO REAL */}
          <div className="w-full lg:w-80">
            <label htmlFor="faq-search-input" className="block font-mono text-[10px] uppercase tracking-wider text-text-tertiary mb-1.5">
              Filtrar por palabra clave ({filtered.length} resultados)
            </label>
            <input
              id="faq-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ej. SHA-256, WASAPI, API, cookies..."
              className="w-full px-3.5 py-2 rounded-lg border border-border bg-surface-base text-xs text-text-primary focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* FILTROS POR CATEGORÍA */}
        <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-border">
          {categories.map((cat) => {
            const count = cat === 'all' ? FAQS.length : FAQS.filter((item) => item.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors inline-flex items-center gap-2 ${
                  activeCategory === cat
                    ? 'bg-text-primary text-background font-bold'
                    : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-border'
                }`}
              >
                <span>{cat === 'all' ? 'Todas las Categorías' : cat}</span>
                <span className="text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* LISTADO DE PREGUNTAS Y RESPUESTAS */}
        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl border border-border bg-surface-base text-center space-y-3">
            <p className="font-display text-lg font-bold text-text-primary">
              No se encontraron preguntas para &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-text-secondary">
              Prueba con otro término técnico o restablece los filtros activos.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-border bg-surface-base overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-surface-elevated/50 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-border text-accent uppercase">
                        {faq.category}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-text-primary">
                        {faq.q}
                      </span>
                    </div>
                    <span className="font-mono text-text-tertiary text-sm shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 pb-5 pt-2 text-xs sm:text-sm text-text-secondary leading-relaxed border-t border-border/50 font-sans max-w-[75ch]"
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 p-6 rounded-xl border border-border bg-surface-base text-center">
          <h3 className="font-display text-base font-bold text-text-primary">¿Tienes una duda adicional?</h3>
          <p className="mt-1 text-xs text-text-secondary">
            Nuestro equipo de arquitectura está disponible para responder requerimientos específicos.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Link
              href="/contact"
              className="py-2 px-4 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              Contactar a Ingeniería
            </Link>
            <Link
              href="/docs"
              className="py-2 px-4 rounded-lg border border-border bg-surface-elevated text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Consultar Documentación →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
