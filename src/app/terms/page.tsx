'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

const SECTIONS = [
  { id: 'term-01', title: '1. Naturaleza del Ecosistema' },
  { id: 'term-02', title: '2. Licenciamiento de Artefactos' },
  { id: 'term-03', title: '3. Verificación de Integridad SHA-256' },
  { id: 'term-04', title: '4. Claves de API y Uso Aceptable' },
];

export default function TermsPage() {
  const [substrate, setSubstrate] = useState<'obsidian' | 'ivory'>('obsidian');
  const isIvory = substrate === 'ivory';

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main
        id="main-content"
        className={`flex-1 w-full transition-colors duration-300 ${
          isIvory ? 'bg-surface-ivory text-ink-primary' : 'bg-background text-text-primary'
        }`}
      >
        <aside className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Estado de los términos">
          <div className="rounded-lg border border-amber-300/30 bg-amber-300/[.06] p-4 text-sm leading-relaxed text-amber-100">
            <strong className="block mb-1">Borrador informativo pendiente de validación</strong>
            No se verificaron razón social, domicilio, jurisdicción, condiciones comerciales ni licencias de cada artefacto. Consulta el archivo LICENSE y los términos que acompañen cada producto antes de distribuirlo; esta página no sustituye asesoría legal.
          </div>
        </aside>
        <div
          className={`max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x ${
            isIvory ? 'border-border-stone' : 'border-border'
          }`}
        >
          {/* Header & Substrate Switcher */}
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b ${
              isIvory ? 'border-border-stone' : 'border-border'
            }`}
          >
            <div className="max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded border font-mono text-xs uppercase mb-3 ${
                  isIvory
                    ? 'border-border-stone bg-surface-stone text-[#1D4ED8]'
                    : 'border-border bg-surface-base text-accent'
                }`}
              >
                <EcosystemIcon name="enterprise" size={14} accentColor="#E07A5F" />
                <span>ALVRYX SYSTEMS // ACUERDO DE SERVICIO v3.4</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Términos de Uso y Distribución de Software
              </h1>
              <p
                className={`mt-2 text-xs sm:text-base leading-relaxed ${
                  isIvory ? 'text-ink-secondary' : 'text-text-secondary'
                }`}
              >
                Condiciones técnicas aplicables al acceso a la plataforma ALVRYX, descarga de paquetes de código y consumo de APIs.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs shrink-0">
              <span className={isIvory ? 'text-ink-tertiary' : 'text-text-tertiary'}>Sustrato:</span>
              <button
                type="button"
                onClick={() => setSubstrate('obsidian')}
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  !isIvory
                    ? 'bg-text-primary text-background border-text-primary font-bold'
                    : 'bg-surface-stone text-ink-secondary border-border-stone'
                }`}
              >
                Obsidiana
              </button>
              <button
                type="button"
                onClick={() => setSubstrate('ivory')}
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  isIvory
                    ? 'bg-ink-primary text-surface-ivory border-ink-primary font-bold'
                    : 'bg-surface-base text-text-secondary border-border'
                }`}
              >
                Marfil Editorial
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div
                className={`lg:sticky lg:top-24 p-5 rounded-xl border space-y-4 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                  CLÁUSULAS OPERATIVAS
                </div>
                <nav aria-label="Índice de términos" className="space-y-2 text-xs font-mono">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={`block py-1.5 px-2.5 rounded transition-colors ${
                        isIvory
                          ? 'text-ink-secondary hover:bg-surface-stone hover:text-ink-primary'
                          : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
                      }`}
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
                <div
                  className={`pt-3 border-t text-[11px] font-mono ${
                    isIvory ? 'border-border-stone text-ink-tertiary' : 'border-border text-text-tertiary'
                  }`}
                >
                  Marco de distribución verificada SHA-256 · v3.4.0
                </div>
              </div>
            </aside>

            {/* 65ch Editorial Reading Column */}
            <div className="lg:col-span-8 space-y-6 max-w-[68ch]">
              <div
                className={`p-4 rounded-lg border text-xs font-mono ${
                  isIvory ? 'border-border-stone bg-surface-stone text-ink-secondary' : 'border-border bg-surface-base text-text-tertiary'
                }`}
              >
                ESTADO DEL DOCUMENTO: Especificación operativa de ingeniería v3.4. Define el marco técnico de uso y responsabilidad de software.
              </div>

              <section
                id="term-01"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  1. Naturaleza del Ecosistema
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  ALVRYX Technologies proporciona acceso a software de escritorio nativo, herramientas de desarrollo, servicios MCP, simuladores WebGL y
                  servicios de telemetría. El acceso a determinadas compilaciones (como canales beta o
                  código de laboratorio) puede estar condicionado al rol de usuario asignado.
                </p>
              </section>

              <section
                id="term-02"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  2. Licenciamiento de Artefactos de Software
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  La licencia aplicable debe comprobarse en el archivo de licencia incluido con el artefacto o en su repositorio oficial. No se encontró una fuente de licencia por producto verificada durante esta auditoría; hasta confirmarla, no se deben presentar estas condiciones como autorización de redistribución.
                </p>
                <ul className={`list-disc pl-5 space-y-1.5 text-sm ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                </ul>
              </section>

              <section
                id="term-03"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  3. Verificación de Integridad Obligatoria
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  El usuario es responsable de verificar que el hash SHA-256 del binario o archivo descargado coincida con la
                  suma oficial publicada en la cabecera HTTP <code className="font-mono font-bold">X-SHA256-Checksum</code> y en la sección{' '}
                  <Link href="/downloads" className="text-accent hover:underline font-semibold">
                    /downloads
                  </Link>
                  . Alvryx Systems no se hace responsable de paquetes modificados por intermediarios ajenos a los servidores oficiales.
                </p>
              </section>

              <section
                id="term-04"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  4. Claves de API y Uso Aceptable
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  Las claves de API generadas desde el Dashboard son estrictamente personales y confidenciales. Cualquier intento
                  de denegación de servicio (DoS), sondeo automatizado de vulnerabilidades o extracción destructiva de datos resultará
                  en la revocación inmediata de la clave y el bloqueo del identificador IP.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
