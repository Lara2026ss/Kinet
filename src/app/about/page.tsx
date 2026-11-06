'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { BrandIdentitySheet } from '@/components/brand/BrandIdentitySheet';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import {
  ArrowRight,
  CheckCircle2,
  LifeBuoy,
  Boxes,
  Compass,
  BookOpen,
  Download,
  Terminal,
} from 'lucide-react';

export default function AboutPage() {
  const ecosystemPillars = [
    {
      title: 'Productos (/products)',
      description:
        'Soluciones de software de alto rendimiento con versiones oficiales, requisitos técnicos e instaladores verificados.',
      href: '/products',
      icon: Boxes,
    },
    {
      title: 'Proyectos (/projects)',
      description:
        'Laboratorios de física aplicada, motores tipográficos, simulación de fluidos y bancos de pruebas interactivos.',
      href: '/projects',
      icon: Compass,
    },
    {
      title: 'Servicios MCP (/products/mcp)',
      description:
        'Conjunto de herramientas Model Context Protocol diseñadas para orquestar agentes de IA y entornos soberanos.',
      href: '/products/mcp',
      icon: Terminal,
    },
    {
      title: 'Documentación (/docs)',
      description:
        'Guías de arquitectura, especificaciones de seguridad, modelos matemáticos y contratos de integración.',
      href: '/docs',
      icon: BookOpen,
    },
    {
      title: 'Descargas (/downloads)',
      description:
        'Centro de distribución con sumas SHA-256 criptográficamente auditables en el navegador mediante Web Crypto API.',
      href: '/downloads',
      icon: Download,
    },
  ];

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
        {/* SECTION 1 (OBSIDIAN): AUTHORSHIP & ECOSYSTEM STRUCTURE */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-border items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>ACERCA DE ALVRYX · SOVEREIGN SYSTEMS & ADVANCED ENGINEERING</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.08]">
                ALVRYX: Sistemas soberanos, infraestructura crítica y computación avanzada
              </h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
                <strong className="text-text-primary">ALVRYX</strong> es una empresa tecnológica matriz especializada en ingeniería de sistemas de alto rendimiento, herramientas de contexto soberano para inteligencia artificial, simulación física y software verificable sin telemetría invasiva.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl surface-depth-dark border border-border p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <AlvryxLogo variant="horizontal" size={32} showSubtitle={false} href="" />
                <span className="font-mono text-xs text-accent font-semibold">MARCA MATRIZ</span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">ORGANIZACIÓN:</span>
                  <span className="text-text-primary font-bold">ALVRYX Technologies</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">ENFOQUE:</span>
                  <span className="text-text-primary">Sistemas Soberanos & MCP</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span className="text-text-tertiary">IDENTIDAD OFICIAL:</span>
                  <span className="text-accent">A Dinámica Aerodinámica</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-text-tertiary">VERIFICACIÓN:</span>
                  <span className="text-emerald-400">100% Criptográfica</span>
                </div>
              </div>
            </div>
          </div>

          {/* Organization of the Ecosystem */}
          <div className="py-14 border-b border-border space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="font-mono text-xs text-accent uppercase tracking-wider font-semibold">
                CATÁLOGO DE OPERACIONES
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                Cómo se estructura la plataforma ALVRYX
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                Cada división dentro de ALVRYX cumple un propósito técnico estricto: producción verificada, laboratorios de computación, protocolos de contexto (MCP) y distribución segura:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ecosystemPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Link
                    key={pillar.title}
                    href={pillar.href}
                    className="p-6 rounded-xl surface-depth-dark border border-border hover:border-accent/50 transition-all flex flex-col justify-between gap-4 group"
                  >
                    <div className="space-y-3">
                      <div className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center text-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-accent transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-accent inline-flex items-center gap-1">
                      <span>Explorar división</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Interactive Brand Identity Sheet */}
          <div className="py-14 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-xs text-accent uppercase tracking-wider font-semibold">
                  SISTEMA DE IDENTIDAD OFICIAL CANÓNICO
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                  Identidad Corporativa ALVRYX sobre Sustrato Dual
                </h2>
              </div>
              <Link
                href="/brand"
                className="font-mono text-xs text-accent hover:underline inline-flex items-center gap-1.5"
              >
                <span>Ver Dossier de Marca Oficial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <BrandIdentitySheet />
          </div>
        </div>

        {/* SECTION 2 (ARCHITECTURAL IVORY #F4F1EA): MANIFESTO & PRINCIPLES */}
        <section className="w-full bg-surface-ivory text-ink-primary border-y border-border-stone">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-14">
            <div className="max-w-4xl space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B4E36] font-bold">
                VISIÓN Y FILOSOFÍA DE INGENIERÍA
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-ink-primary">
                &ldquo;El software de calidad se demuestra con binarios verificables, latencia medida y diseño deliberado, nunca con promesas vacías.&rdquo;
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Cada herramienta desarrollada en ALVRYX responde a un problema real de ingeniería: desde procesar espectrogramas de audio en menos de un milisegundo en Windows hasta orquestar contextos soberanos con MCP, simular toberas isentrópicas De Laval o medir texto sin reflujo del DOM en el navegador.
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
                Comunicación Directa con ALVRYX
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary">
                Utiliza el Centro de Soporte o la página de Contacto para consultas de arquitectura, reportes o colaboración.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/support">
                <Button variant="primary" leftIcon={<LifeBuoy className="w-4 h-4" />}>
                  Abrir Centro de Soporte
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Contacto Directo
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
