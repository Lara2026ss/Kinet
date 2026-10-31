'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { BrandIdentitySheet } from '@/components/brand/BrandIdentitySheet';
import { NexoraSymbolSvg } from '@/components/brand/NexoraLogo';
import {
  ArrowRight,
  CheckCircle2,
  LifeBuoy,
} from 'lucide-react';

export default function AboutPage() {
  const principles = [
    {
      code: 'PRINCIPIO 01',
      title: 'Ingeniería Nativa y Cero Sobrecarga',
      description:
        'Priorizamos binarios ligeros, ejecución nativa en C# / WinUI 3 y simulaciones directas en WebGL sin capas de abstracción innecesarias que degraden la batería o la latencia.',
    },
    {
      code: 'PRINCIPIO 02',
      title: 'Integridad Criptográfica Verificable',
      description:
        'Cada paquete publicado incluye su suma SHA-256 oficial, validación de cabeceras PE/MZ en servidor y enlaces firmados de corta duración.',
    },
    {
      code: 'PRINCIPIO 03',
      title: 'Transparencia Técnica Absoluta',
      description:
        'No inventamos métricas comerciales ni exponemos compilaciones Debug como si fueran instaladores finales. El estado real de cada proyecto se documenta con rigor.',
    },
    {
      code: 'PRINCIPIO 04',
      title: 'Respeto por el Entorno del Usuario',
      description:
        'Cero rastreadores publicitarios, cero telemetría invasiva y soporte completo para navegación por teclado y reducción de movimiento.',
    },
  ];

  const stackMatrix = [
    {
      domain: 'Sistemas Nativos & Audio',
      color: 'text-domain-zenith',
      tools: ['C# 12', '.NET 8', 'WinUI 3', 'WASAPI Loopback', 'DirectX Composition'],
    },
    {
      domain: 'Web & Simulación Física',
      color: 'text-domain-coldgas',
      tools: ['TypeScript 5', 'Next.js 16', 'React 19', 'WebGL / Three.js', 'Motion 12'],
    },
    {
      domain: 'Infraestructura & Seguridad',
      color: 'text-domain-works',
      tools: ['Node.js 22 LTS', 'Fastify', 'Firebase Admin SDK', 'GCS V4 Signed URLs', 'FIPS 180-4 SHA-256'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECTION 1 (OBSIDIAN): AUTHORSHIP HEADER */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-border items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                <span className="w-2 h-2 rounded-full bg-surface-ivory" />
                <span>06 // IDENTIDAD DE AUTORÍA Y FILOSOFÍA TÉCNICA</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.08]">
                Alvryx — Ingeniería Independiente detrás del Ecosistema NEXORA
              </h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
                <strong className="text-text-primary">NEXORA</strong> es la plataforma central concebida por <strong className="text-text-primary">Alvryx</strong> para articular, documentar y distribuir sus proyectos de software de escritorio, simuladores físicos e infraestructura en la nube bajo un mismo estándar de rigor técnico.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl surface-depth-dark border border-border p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <NexoraSymbolSvg size={36} color="#F4F2ED" />
                <span className="font-mono text-xs text-accent">ALVRYX // ARCHITECT</span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">CREADOR:</span>
                  <span className="text-text-primary font-bold">Alvryx</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">PLATAFORMA:</span>
                  <span className="text-text-primary">NEXORA Digital Ecosystem</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">FOCO:</span>
                  <span className="text-text-secondary">Desktop · Cloud · Physics</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-text-tertiary">TELEMETRÍA:</span>
                  <span className="text-emerald-400">0% Comercial</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Brand Identity Sheet */}
          <div className="py-14 space-y-6 border-b border-border">
            <div className="space-y-2">
              <span className="font-mono text-xs text-accent uppercase tracking-wider">
                ARQUITECTURA DE MARCA // NEXORA MONOLITH
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                Hoja de Identidad sobre Fondos Claros y Oscuros
              </h2>
            </div>
            <BrandIdentitySheet />
          </div>
        </div>

        {/* SECTION 2 (ARCHITECTURAL IVORY #F4F1EA): MANIFESTO & PRINCIPLES */}
        <section className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-14">
            <div className="max-w-4xl space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B4E36] font-bold">
                DECLARACIÓN DE ARQUITECTURA
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-ink-primary">
                &ldquo;El software de calidad se demuestra con binarios verificables, latencia medida y diseño deliberado, nunca con promesas vacías.&rdquo;
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Cada herramienta publicada en NEXORA responde a un problema real de ingeniería: desde procesar espectrogramas de audio en menos de un milisegundo en Windows hasta simular toberas isentrópicas De Laval en el navegador sin conexión a internet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {principles.map((p) => (
                <div
                  key={p.code}
                  className="p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-3 shadow-editorial-light"
                >
                  <span className="font-mono text-xs text-[#9B4E36] font-bold block">
                    {p.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink-primary">
                    {p.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3 (OBSIDIAN): STACK & CONTACT */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-x border-border space-y-12">
          <div className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Dominios Tecnológicos y Herramientas
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {stackMatrix.map((group) => (
                <div
                  key={group.domain}
                  className="p-6 rounded-xl surface-depth-dark border border-border space-y-4"
                >
                  <div
                    className={`font-mono text-xs uppercase tracking-wider border-b border-border pb-3 font-bold ${group.color}`}
                  >
                    {group.domain}
                  </div>
                  <ul className="space-y-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="flex items-center gap-2.5 text-xs font-mono text-text-primary"
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${group.color}`} />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-xl surface-depth-dark border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-text-primary">
                Comunicación Directa con Alvryx
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary">
                Utiliza el Centro de Soporte Técnico para consultas de arquitectura, reportes o colaboración.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/support">
                <Button variant="primary" leftIcon={<LifeBuoy className="w-4 h-4" />}>
                  Abrir Canal de Soporte
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explorar Productos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
