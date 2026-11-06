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
    a: 'ALVRYX Technologies es la empresa tecnológica matriz responsable de la investigación, compilación de sistemas nativos, infraestructura soberana y servicios MCP. La plataforma corporativa centraliza el catálogo de productos (ZenithPulse, Alvryx Works, Cold-Gas Lab, Pretext), servicios y herramientas con verificación criptográfica SHA-256.',
  },
  {
    category: 'Seguridad & Cripto',
    q: '¿Cómo verifico la integridad de los paquetes descargados?',
    a: 'Cada artefacto distribuido por Alvryx cuenta con una suma criptográfica SHA-256 inmutable generada al momento de la compilación. Puedes comprobarla en PowerShell ejecutando `Get-FileHash -Algorithm SHA256 <archivo.zip>` o utilizando el verificador en vivo incluido en la sección /downloads.',
  },
  {
    category: 'Productos',
    q: '¿Por qué la descarga de ZenithPulse está restringida?',
    a: 'ZenithPulse se encuentra en compilación interna de depuración (Debug) optimizada para pruebas de latencia WASAPI en laboratorio. Para garantizar una experiencia robusta y evitar dependencias ausentes del Windows App SDK, la descarga pública se habilitará una vez generado el instalador release self-contained vía CI/CD.',
  },
  {
    category: 'Productos',
    q: '¿Cold-Gas Lab 3D requiere conexión constante a internet?',
    a: 'No. El paquete de Cold-Gas Lab 3D es 100% autosuficiente y portátil. Tanto el código fuente como los bundles WebGL Three.js funcionan completamente offline sin enviar telemetría a servidores externos.',
  },
  {
    category: 'Cuentas & API',
    q: '¿Cómo genero una clave de API para telemetría?',
    a: 'Inicia sesión con tu cuenta de desarrollador en ALVRYX y dirígete a la pestaña "Claves API" dentro de tu Dashboard (/dashboard). Las claves son tokens criptográficos seguros de 256 bits generados con crypto nativo de Node.js.',
  },
  {
    category: 'Seguridad & Cripto',
    q: '¿Qué política de privacidad y cookies aplica en ALVRYX?',
    a: 'ALVRYX utiliza exclusivamente cookies HTTP-Only con directiva SameSite="Lax" para la persistencia segura de la sesión. No utilizamos rastreadores publicitarios de terceros ni comercializamos telemetría de usuario.',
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
              <span>BASE DE CONOCIMIENTO TÉCNICO // ALVRYX v4.0</span>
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
