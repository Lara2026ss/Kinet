'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { NexoraSymbolSvg } from '@/components/brand/NexoraLogo';
import {
  ArrowLeft,
  Download,
  Terminal,
  ArrowRight,
} from 'lucide-react';

export default function NotFound() {
  const [pulseCoord, setPulseCoord] = useState({ x: 240, y: 120 });

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 7 Cols: Architectural 404 Telemetry & Recovery Navigation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-elevated border border-border font-mono text-xs text-accent">
              <Terminal className="w-3.5 h-3.5" />
              <span>HTTP 404 // VECTOR DE RUTA FUERA DE ÍNDICE</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-text-primary leading-[1.04]">
              Coordenada no registrada en el monolito NEXORA.
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
              El recurso o ruta solicitada no existe o ha sido reubicado dentro de la arquitectura actual. Utiliza el radar interactivo o accede directamente a los módulos verificados del ecosistema.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/">
                <Button variant="primary" size="lg" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Volver al Inicio
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Catálogo de Productos
                </Button>
              </Link>
              <Link href="/downloads">
                <Button variant="outline" size="lg" leftIcon={<Download className="w-4 h-4 text-domain-coldgas" />}>
                  Centro de Descargas
                </Button>
              </Link>
            </div>

            {/* Quick Recovery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-border font-mono text-xs">
              <Link
                href="/products/zenithpulse"
                className="p-3.5 rounded-lg bg-surface hover:bg-surface-elevated border border-border hover:border-amber-500/40 transition-colors"
              >
                <span className="text-[10px] text-domain-zenith block">WINDOWS</span>
                <span className="text-text-primary font-semibold">ZenithPulse →</span>
              </Link>
              <Link
                href="/products/cold-gas-lab"
                className="p-3.5 rounded-lg bg-surface hover:bg-surface-elevated border border-border hover:border-sky-500/40 transition-colors"
              >
                <span className="text-[10px] text-domain-coldgas block">WEBGL 3D</span>
                <span className="text-text-primary font-semibold">Cold-Gas Lab 3D →</span>
              </Link>
              <Link
                href="/docs"
                className="p-3.5 rounded-lg bg-surface hover:bg-surface-elevated border border-border hover:border-accent/40 transition-colors"
              >
                <span className="text-[10px] text-accent block">DOCS</span>
                <span className="text-text-primary font-semibold">Manuales Técnicos →</span>
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Spatial Coordinate Scanner */}
          <div
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setPulseCoord({
                x: Math.round(((e.clientX - rect.left) / rect.width) * 420),
                y: Math.round(((e.clientY - rect.top) / rect.height) * 280),
              });
            }}
            className="lg:col-span-5 rounded-xl border border-border surface-depth-dark p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between font-mono text-xs border-b border-border pb-3">
              <span className="text-text-primary font-semibold">ESCÁNER DE SECTOR // 404</span>
              <span className="text-accent">
                X:{pulseCoord.x} Y:{pulseCoord.y}
              </span>
            </div>

            <div className="relative bg-[#050608] rounded-lg border border-border p-4 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 420 260" className="w-full h-auto">
                <circle cx="210" cy="130" r="95" fill="none" stroke="#1D222D" strokeDasharray="4 4" />
                <circle cx="210" cy="130" r="52" fill="none" stroke="#1D222D" />
                <line x1="0" y1={pulseCoord.y} x2="420" y2={pulseCoord.y} stroke="#C86D51" strokeOpacity="0.45" />
                <line x1={pulseCoord.x} y1="0" x2={pulseCoord.x} y2="260" stroke="#C86D51" strokeOpacity="0.45" />
                <circle cx={pulseCoord.x} cy={pulseCoord.y} r="6" fill="#C86D51" />
                <text
                  x="210"
                  y="142"
                  fill="#F4F2ED"
                  fontSize="44"
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                  opacity="0.18"
                >
                  404
                </text>
              </svg>
              <div className="absolute pointer-events-none">
                <NexoraSymbolSvg size={48} color="#F4F2ED" />
              </div>
            </div>

            <div className="p-3 rounded bg-background border border-border font-mono text-[11px] text-text-secondary flex items-center justify-between">
              <span>ESTADO DEL KERNEL:</span>
              <span className="text-emerald-400">OPERATIVO · RUTA NO ASIGNADA</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
