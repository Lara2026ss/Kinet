'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

const SECTIONS = [
  { id: 'sec-01', title: '1. Cero Comercialización de Información' },
  { id: 'sec-02', title: '2. Cookies y Persistencia de Sesión' },
  { id: 'sec-03', title: '3. Telemetría de Productos Locales' },
  { id: 'sec-04', title: '4. Control de Datos y Cierre de Cuenta' },
];

export default function PrivacyPage() {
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
                    ? 'border-border-stone bg-surface-stone text-[#9B4E36]'
                    : 'border-border bg-surface-base text-accent'
                }`}
              >
                <EcosystemIcon name="security" size={14} accentColor="#E07A5F" />
                <span>ALVRYX SYSTEMS // TRANSPARENCIA DE DATOS v3.4</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Política de Privacidad &amp; Telemetría
              </h1>
              <p
                className={`mt-2 text-xs sm:text-base leading-relaxed ${
                  isIvory ? 'text-ink-secondary' : 'text-text-secondary'
                }`}
              >
                Directivas operativas que rigen el tratamiento de datos técnicos, autenticación de sesiones y telemetría en la plataforma ALVRYX.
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
                  ÍNDICE DEL DOCUMENTO
                </div>
                <nav aria-label="Índice de privacidad" className="space-y-2 text-xs font-mono">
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
                  Revisión técnica: v3.4.0 · 0% telemetría comercial
                </div>
              </div>
            </aside>

            {/* 65ch Editorial Reading Column */}
            <div className="lg:col-span-8 space-y-6 max-w-[68ch]">
              <div
                className={`p-4 rounded-lg border text-xs font-mono ${
                  isIvory
                    ? 'border-amber-700/30 bg-amber-500/10 text-amber-900'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                }`}
              >
                NOTA DE TRANSPARENCIA: Este documento describe con exactitud técnica cómo el software de Alvryx gestiona tus datos.
              </div>

              <section
                id="sec-01"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  1. Principio Rector: Cero Comercialización de Información
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  Alvryx Systems no vende, arrienda ni comercializa bajo ninguna circunstancia información personal, correos
                  electrónicos, identificadores de máquina ni telemetría técnica a terceros o redes de publicidad.
                </p>
              </section>

              <section
                id="sec-02"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  2. Cookies y Persistencia de Sesión
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  ALVRYX emplea exclusivamente una cookie técnica esencial de sesión denominada{' '}
                  <code className="font-mono font-bold">alvryx_session</code> (con soporte transparente para tokens legados).
                </p>
                <ul className={`list-disc pl-5 space-y-1.5 font-mono text-xs ${isIvory ? 'text-ink-secondary' : 'text-text-tertiary'}`}>
                  <li>Configurada con atributos HttpOnly, SameSite=&quot;Lax&quot; y Secure en producción.</li>
                  <li>Finalidad exclusiva: Identificar tu cuenta autenticada para descargas y claves API.</li>
                  <li>No utilizamos Google Analytics, píxeles de Meta ni scripts de rastreo invasivos.</li>
                </ul>
              </section>

              <section
                id="sec-03"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  3. Telemetría de Productos Locales (ZenithPulse &amp; Cold-Gas Lab)
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  Las aplicaciones que se ejecutan localmente en tu sistema operativo operan bajo aislamiento estricto:
                </p>
                <ul className={`list-disc pl-5 space-y-1.5 text-sm ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  <li>
                    <strong>ZenithPulse:</strong> El análisis WASAPI Loopback se procesa 100% en la memoria RAM y DirectX de tu equipo. Ningún flujo o fragmento de audio es grabado ni transmitido a servidores remotos.
                  </li>
                  <li>
                    <strong>Cold-Gas Lab 3D:</strong> El integrador RK4 se ejecuta íntegramente en el navegador web local.
                  </li>
                </ul>
              </section>

              <section
                id="sec-04"
                className={`p-6 rounded-xl border space-y-3 ${
                  isIvory ? 'bg-surface-alabaster border-border-stone' : 'bg-surface-base border-border'
                }`}
              >
                <h2 className="font-display text-lg font-bold">
                  4. Control de tus Datos y Cierre de Cuenta
                </h2>
                <p className={`text-sm leading-relaxed ${isIvory ? 'text-ink-secondary' : 'text-text-secondary'}`}>
                  Puedes revocar tus claves de API o cerrar tu sesión en cualquier momento desde tu panel de{' '}
                  <Link href="/account" className="text-accent hover:underline font-semibold">
                    Ajustes de Cuenta (/account)
                  </Link>
                  . Para solicitar la eliminación definitiva de tu usuario de la base de datos de autenticación, puedes comunicarte a{' '}
                  <code className="font-mono font-bold">contact@alvryx.dev</code>.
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
