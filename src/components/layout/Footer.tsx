'use client';

import React from 'react';
import Link from 'next/link';
import { NexoraLogo, NexoraWordmarkSvg } from '@/components/brand/NexoraLogo';
import { ShieldCheck, ArrowUpRight, Terminal, Compass } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#040507] border-t border-border text-text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Architectural Status Bar */}
        <div className="py-10 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>ECOSISTEMA DIGITAL OFICIAL DE ALVRYX</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              NEXORA — Ingeniería Nativa, Simulación Física y Distribución Verificada.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-text-secondary">
            <Link
              href="/downloads#verifier"
              className="px-3.5 py-2 rounded-md bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>FIPS 180-4 SHA-256 VERIFIER</span>
            </Link>
            <Link
              href="/showcase"
              className="px-3.5 py-2 rounded-md bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright inline-flex items-center gap-2 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-accent" />
              <span>INTERACTIVE SHOWCASE &amp; LAB</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation Matrix */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-5 pr-4">
            <NexoraLogo variant="horizontal" size={32} showSubtitle />
            <p className="text-sm text-text-secondary leading-relaxed max-w-md">
              Plataforma soberana de software diseñada y mantenida por{' '}
              <strong className="text-text-primary font-semibold">Alvryx</strong>. Articula herramientas nativas en C# y WinUI 3, microservicios en nube, simulación aerotermodinámica WebGL y validación criptográfica abierta.
            </p>
            <div className="p-3.5 rounded-lg bg-surface/80 border border-border font-mono text-[11px] text-text-tertiary space-y-1 max-w-md">
              <div className="flex items-center gap-2 text-text-secondary">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>STACK: NEXT.JS 16 · REACT 19 · MOTION 12 · TAILWIND</span>
              </div>
              <div>SEGURIDAD: REGLAS ZERO-TRUST &amp; URLS FIRMADAS GCS V4 (15m TTL)</div>
            </div>
          </div>

          {/* 01 Sistemas */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              01 / Sistemas
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/products/zenithpulse"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-domain-zenith" />
                  <span>ZenithPulse</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://alvryx-works.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-domain-works" />
                  <span>Alvryx Works</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-domain-works" />
                </a>
              </li>
              <li>
                <Link
                  href="/products/cold-gas-lab"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-domain-coldgas" />
                  <span>Cold-Gas Lab 3D</span>
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-text-primary transition-colors font-mono text-xs text-text-tertiary">
                  Catálogo Completo →
                </Link>
              </li>
            </ul>
          </div>

          {/* 02 Especificaciones */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              02 / Especificaciones
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/docs/verificacion-sha256"
                  className="hover:text-text-primary transition-colors"
                >
                  Protocolo de Integridad SHA-256
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/arquitectura-zenithpulse"
                  className="hover:text-text-primary transition-colors"
                >
                  Pipeline WinUI 3 &amp; WASAPI FFT
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/cold-gas-lab-guia"
                  className="hover:text-text-primary transition-colors"
                >
                  Ecuaciones De Laval &amp; RK4
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/alvryx-creador"
                  className="hover:text-text-primary transition-colors"
                >
                  Manifiesto Técnico de Alvryx
                </Link>
              </li>
            </ul>
          </div>

          {/* 03 Plataforma */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              03 / Plataforma
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link href="/downloads" className="hover:text-text-primary transition-colors">
                  Centro de Descargas
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-text-primary transition-colors text-accent">
                  Showcase Interactivo
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-text-primary transition-colors">
                  Laboratorio &amp; Pretext
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-text-primary transition-colors">
                  Registro de Versiones
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-text-primary transition-colors">
                  Acerca de Alvryx
                </Link>
              </li>
            </ul>
          </div>

          {/* 04 Empresa & Acceso */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              04 / Acceso &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link href="/login" className="hover:text-text-primary transition-colors font-medium text-text-primary">
                  Acceso a Workspace →
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-text-primary transition-colors">
                  Contacto de Ingeniería
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-text-primary transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-text-primary transition-colors text-xs text-text-tertiary">
                  Privacidad &amp; Datos
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-text-primary transition-colors text-xs text-text-tertiary">
                  Términos de Servicio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Signature Strip */}
        <div className="py-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-85">
          <NexoraWordmarkSvg height={28} color="#2A313E" accentColor="#C86D51" />
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-text-tertiary">
            <span>© {new Date().getFullYear()} ALVRYX SYSTEMS · NEXORA v3.4.0</span>
            <span>·</span>
            <span className="text-emerald-400">0% TELEMETRÍA COMERCIAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
