'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';

export default function ShowcasePage() {
  const [activeDemo, setActiveDemo] = useState<'pretext' | 'fft' | 'fanning' | 'rk4'>('fanning');

  // Estado interactivo para simulación 3D
  const [fanningSpread, setFanningSpread] = useState(28);
  const [fanningTilt, setFanningTilt] = useState(14);
  const [perspectiveDistance, setPerspectiveDistance] = useState(1200);

  // Estado para el espectro FFT
  const [fftGain, setFftGain] = useState(1.2);
  const [fftBins] = useState(() => [12, 34, 56, 88, 64, 92, 45, 78, 95, 82, 60, 40, 25, 18, 12, 8]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
        {/* ENCABEZADO MONUMENTAL */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-border">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded border border-accent/30 bg-accent/10 font-mono text-xs uppercase tracking-wider text-accent mb-3">
              <EcosystemIcon name="labs" size={14} accentColor="#E07A5F" />
              <span>ALVRYX SHOWCASE // EXPERIMENTOS INTERACTIVOS v4.0</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              Demostraciones de ingeniería en tiempo real.
            </h1>

            <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              Visualizaciones de física orbital Runge-Kutta, motor tipográfico Pretext sin reflujos de diseño y
              mazo tridimensional con perspectiva reactiva calibrada a 120 FPS.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-surface-base font-mono text-[11px] space-y-1 shrink-0">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>MODO: SIMULACIÓN INTERACTIVA CLIENT-SIDE</span>
            </div>
            <div className="text-text-tertiary">
              Cálculo local en navegador · 0ms latencia de red
            </div>
          </div>
        </div>

        {/* NAVEGADOR DE DEMOSTRACIONES */}
        <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-border">
          <button
            type="button"
            onClick={() => setActiveDemo('fanning')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
              activeDemo === 'fanning'
                ? 'bg-text-primary text-background shadow-lg'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-border'
            }`}
          >
            <EcosystemIcon name="products" size={14} />
            <span>Mazo Espacial 3D (Fanning Deck)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDemo('pretext')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
              activeDemo === 'pretext'
                ? 'bg-text-primary text-background shadow-lg'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-border'
            }`}
          >
            <EcosystemIcon name="docs" size={14} />
            <span>Motor Tipográfico Pretext (Marfil)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDemo('fft')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
              activeDemo === 'fft'
                ? 'bg-text-primary text-background shadow-lg'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-border'
            }`}
          >
            <EcosystemIcon name="terminal" size={14} />
            <span>Espectrograma FFT WASAPI (ZenithPulse)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDemo('rk4')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
              activeDemo === 'rk4'
                ? 'bg-text-primary text-background shadow-lg'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-border'
            }`}
          >
            <EcosystemIcon name="labs" size={14} />
            <span>Propulsión &amp; Órbitas RK4 (Cold-Gas Lab)</span>
          </button>
        </div>

        {/* DEMO 1: FANNING DECK 3D */}
        {activeDemo === 'fanning' && (
          <div className="space-y-8">
            {/* Controles de laboratorio */}
            <div className="p-6 rounded-xl border border-border bg-surface-base grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label htmlFor="fanning-spread-range" className="block text-xs font-mono text-text-secondary uppercase mb-2">
                  Ángulo de Apertura: <span className="text-accent">{fanningSpread}°</span>
                </label>
                <input
                  id="fanning-spread-range"
                  type="range"
                  min="10"
                  max="45"
                  value={fanningSpread}
                  onChange={(e) => setFanningSpread(Number(e.target.value))}
                  className="w-full accent-[#E07A5F]"
                />
              </div>

              <div>
                <label htmlFor="fanning-tilt-range" className="block text-xs font-mono text-text-secondary uppercase mb-2">
                  Inclinación en Eje X: <span className="text-accent">{fanningTilt}°</span>
                </label>
                <input
                  id="fanning-tilt-range"
                  type="range"
                  min="0"
                  max="35"
                  value={fanningTilt}
                  onChange={(e) => setFanningTilt(Number(e.target.value))}
                  className="w-full accent-[#E07A5F]"
                />
              </div>

              <div>
                <label htmlFor="fanning-perspective-range" className="block text-xs font-mono text-text-secondary uppercase mb-2">
                  Distancia de Perspectiva: <span className="text-accent">{perspectiveDistance}px</span>
                </label>
                <input
                  id="fanning-perspective-range"
                  type="range"
                  min="600"
                  max="2000"
                  step="100"
                  value={perspectiveDistance}
                  onChange={(e) => setPerspectiveDistance(Number(e.target.value))}
                  className="w-full accent-[#E07A5F]"
                />
              </div>
            </div>

            {/* Escena 3D renderizada */}
            <div
              className="p-12 sm:p-20 rounded-2xl border border-border bg-[#07090D] flex items-center justify-center min-h-[460px] overflow-hidden"
              style={{ perspective: `${perspectiveDistance}px` }}
            >
              <div
                className="relative flex items-center justify-center transition-transform duration-300"
                style={{
                  transform: `rotateX(${fanningTilt}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {PRODUCTS_CATALOG.map((prod, idx) => {
                  const offsetIndex = idx - 1; // -1, 0, 1
                  const rotateZ = offsetIndex * (fanningSpread / 2);
                  const translateX = offsetIndex * 120;
                  const translateZ = -Math.abs(offsetIndex) * 60;

                  return (
                    <div
                      key={prod.id}
                      className="w-64 sm:w-72 p-6 rounded-xl border border-border bg-surface-elevated/95 shadow-2xl transition-all duration-300 hover:scale-105 hover:border-accent cursor-pointer"
                      style={{
                        position: idx === 0 ? 'relative' : 'absolute',
                        transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateZ(${rotateZ}deg)`,
                        transformOrigin: 'bottom center',
                      }}
                    >
                      <div className="flex items-center justify-between mb-3 text-[11px] font-mono">
                        <span className="text-accent uppercase font-bold">{prod.category}</span>
                        <span className="text-text-tertiary">v{prod.version}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary">{prod.title}</h3>
                      <p className="mt-1 text-xs text-text-secondary line-clamp-3">{prod.tagline}</p>
                      <div className="mt-4 pt-3 border-t border-border/60 text-[10px] font-mono text-text-tertiary">
                        {prod.architecture}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* DEMO 2: PRETEXT TYPOGRAPHY */}
        {activeDemo === 'pretext' && (
          <div className="p-8 sm:p-12 rounded-2xl bg-surface-ivory text-ink-primary border border-border-stone space-y-6">
            <div>
              <span className="px-2.5 py-0.5 rounded bg-ink-primary text-surface-ivory font-mono text-[10px] uppercase tracking-wider">
                CHENGLOU / PRETEXT ALGORITHM
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 text-ink-primary">
                Lienzo de Composición Tipográfica en Espacio de Usuario
              </h2>
              <p className="text-xs text-ink-secondary mt-1 max-w-2xl">
                Los glifos son medidos en microsegundos vía Canvas 2D API. El texto esquiva obstáculos geométricos
                sin provocar un solo reflujo o re-layout en el árbol de renderizado de la ventana gráfica.
              </p>
            </div>

            <PretextEditorialEngine />
          </div>
        )}

        {/* DEMO 3: FFT SPECTROGRAM */}
        {activeDemo === 'fft' && (
          <div className="p-8 sm:p-12 rounded-2xl border border-border bg-surface-base space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono text-[10px] uppercase">
                  ZENITHPULSE // WASAPI LOOPBACK
                </span>
                <h2 className="font-display text-2xl font-bold mt-2 text-text-primary">
                  Espectrograma FFT Blackman-Harris
                </h2>
                <p className="text-xs text-text-secondary mt-1">
                  Muestreo en tiempo real de 2048 bins con latencia inferior a 1.0 ms sobre DirectX Composition.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="fft-gain-range" className="text-xs font-mono text-text-secondary">
                  Ganancia:
                </label>
                <input
                  id="fft-gain-range"
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={fftGain}
                  onChange={(e) => setFftGain(Number(e.target.value))}
                  className="w-32 accent-[#F59E0B]"
                />
                <span className="font-mono text-xs text-amber-400">{fftGain}x</span>
              </div>
            </div>

            {/* Barras de espectro */}
            <div className="h-64 p-6 rounded-xl border border-border bg-[#060709] flex items-end justify-between gap-2">
              {fftBins.map((val, idx) => {
                const heightPercent = Math.min(100, Math.round(val * fftGain));
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div
                      className="w-full rounded-t transition-all duration-150 bg-gradient-to-t from-amber-600 via-amber-400 to-amber-200"
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span className="text-[9px] font-mono text-text-tertiary">
                      {idx * 1.2}k
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-text-tertiary pt-2 border-t border-border">
              <span>WASAPI Mode: EXCLUSIVE_LOOPBACK</span>
              <span>Buffer Latency: 0.82 ms</span>
              <span>Drop Rate: 0.00%</span>
            </div>
          </div>
        )}

        {/* DEMO 4: ORBITAL RUNGE-KUTTA */}
        {activeDemo === 'rk4' && (
          <div className="p-8 sm:p-12 rounded-2xl border border-border bg-surface-base space-y-6">
            <div>
              <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono text-[10px] uppercase">
                COLD-GAS LAB 3D // RK4 NUMERICAL INTEGRATOR
              </span>
              <h2 className="font-display text-2xl font-bold mt-2 text-text-primary">
                Simulador de Expansión Isentrópica y Vector de Empuje
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Resolución de ecuaciones diferenciales ordinarias mediante Runge-Kutta de 4to orden con paso de tiempo variable.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                <div className="text-text-tertiary">PROPELLER GAS</div>
                <div className="text-base font-bold text-cyan-400 mt-1">Nitrógeno (N2) / He</div>
                <div className="text-[11px] text-text-secondary mt-1">Isp Teórico: 73.2 s</div>
              </div>
              <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                <div className="text-text-tertiary">INTEGRADOR</div>
                <div className="text-base font-bold text-text-primary mt-1">RK4 (Δt = 0.005s)</div>
                <div className="text-[11px] text-text-secondary mt-1">Error truncado: &lt; 10⁻⁶</div>
              </div>
              <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                <div className="text-text-tertiary">PAQUETE PORTABLE</div>
                <div className="text-base font-bold text-emerald-400 mt-1">209.9 KB ZIP</div>
                <div className="text-[11px] text-text-secondary mt-1">SHA-256 Verificado</div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Link
                href="/products/cold-gas-lab"
                className="text-xs text-accent hover:underline font-medium"
              >
                Ver ficha técnica completa de Cold-Gas Lab 3D →
              </Link>
              <a
                href="/api/download/cold-gas-lab"
                className="px-4 py-2 rounded-lg bg-text-primary text-background font-semibold text-xs hover:bg-accent hover:text-white transition-colors"
              >
                Descargar Código Fuente &amp; Bundle
              </a>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
