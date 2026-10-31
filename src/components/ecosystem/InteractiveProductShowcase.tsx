'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { RevealLens } from '@/components/interaction/RevealLens';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Lock,
  Sliders,
  Radio,
  Gauge,
} from 'lucide-react';

/**
 * Interactive Product Showcase combining:
 * 1. Bespoke Interactive Studio View (each product has its own live interactive simulator/widget and unique domain color signature).
 * 2. 3D Isometric Fanning Card Stack View (inspired by the X studio deck reference) with spring-articulated card selection.
 */
export function InteractiveProductShowcase() {
  const [viewMode, setViewMode] = useState<'studio' | 'fanning'>('studio');
  const [activeDeckIndex, setActiveDeckIndex] = useState<number>(0);

  // 1. ZenithPulse Live FFT Interactive State
  const [fftWindow, setFftWindow] = useState<'blackman' | 'hann' | 'flattop'>('blackman');
  const [hoveredBin, setHoveredBin] = useState<number | null>(8);

  // 2. Alvryx Works Live Webhook & Health Probe State
  const [probeCount, setProbeCount] = useState<number>(1);
  const [lastLatency, setLastLatency] = useState<number>(24);
  const [isProbing, setIsProbing] = useState<boolean>(false);

  // 3. Cold-Gas Lab 3D Live De Laval Nozzle Simulator State
  const [propellant, setPropellant] = useState<'N2' | 'He' | 'Ar'>('N2');
  const [chamberPressureBar, setChamberPressureBar] = useState<number>(12);

  const zenith = PRODUCTS_CATALOG[0];
  const alvryxWorks = PRODUCTS_CATALOG[1];
  const coldGas = PRODUCTS_CATALOG[2];

  // Computed FFT spectrum bars by window function
  const baseBins = [
    24, 38, 62, 88, 114, 102, 84, 110, 126, 98, 76, 64, 86, 104, 90, 68, 52, 74, 94, 80, 62, 46,
    56, 70, 58, 42, 34, 46, 52, 38, 28, 20,
  ];
  const windowMultiplier =
    fftWindow === 'blackman' ? 1.0 : fftWindow === 'hann' ? 0.88 : 0.76;

  // Computed De Laval physics for Cold-Gas Lab 3D
  const gasSpecs = {
    N2: { name: 'Nitrógeno (N₂)', isp: 73, gamma: 1.4, color: '#38BDF8', machExit: 3.42 },
    He: { name: 'Helio (He)', isp: 168, gamma: 1.66, color: '#818CF8', machExit: 4.15 },
    Ar: { name: 'Argón (Ar)', isp: 56, gamma: 1.67, color: '#2DD4BF', machExit: 3.88 },
  }[propellant];
  const thrustMilliNewtons = Math.round(chamberPressureBar * 42.5 * (gasSpecs.isp / 73));

  const triggerCloudProbe = () => {
    setIsProbing(true);
    setTimeout(() => {
      setProbeCount((c) => c + 1);
      setLastLatency(21 + ((probeCount * 3) % 6));
      setIsProbing(false);
    }, 240);
  };

  return (
    <div className="space-y-10">
      {/* Top Mode Switcher Bar (Studio Objects vs 3D Fanning Deck) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-surface-ivory" />
            <span>01 // OBJETOS DIGITALES &amp; SIMULACIÓN EN VIVO</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
            Ecosistema de Productos con Identidad Propia
          </h2>
          <p className="text-sm text-text-secondary max-w-2xl">
            Cada sistema opera bajo su propia arquitectura y firma visual: instrumentación acústica en C# (<span className="text-domain-zenith font-medium">ZenithPulse</span>), nube distribuida (<span className="text-domain-works font-medium">Alvryx Works</span>) y propulsión orbital WebGL (<span className="text-domain-coldgas font-medium">Cold-Gas Lab 3D</span>).
          </p>
        </div>

        {/* View Mode Selector (UIArc Morphing Switch) */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <div className="inline-flex p-1 rounded-lg bg-surface border border-border">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={`relative px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors z-10 ${
                viewMode === 'studio'
                  ? 'text-[#050608] font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {viewMode === 'studio' && (
                <motion.span
                  layoutId="showcase-mode-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-md bg-surface-ivory -z-10"
                />
              )}
              Vista Interactiva Completa
            </button>
            <button
              type="button"
              onClick={() => setViewMode('fanning')}
              className={`relative px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors z-10 ${
                viewMode === 'fanning'
                  ? 'text-[#050608] font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {viewMode === 'fanning' && (
                <motion.span
                  layoutId="showcase-mode-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-md bg-surface-ivory -z-10"
                />
              )}
              Mazo Espacial 3D (Fanning Deck)
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'fanning' ? (
          /* MODE 2: 3D ISOMETRIC FANNING CARD STACK (Inspired by X Reference #2) */
          <motion.div
            key="fanning-deck"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-border bg-[#07090E] bg-architectural-grid p-6 sm:p-12 overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-text-tertiary block">
                  CINEMÁTICA ESPACIAL // FANNING STUDIO STACK
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary mt-1">
                  Selecciona una tarjeta del abanico para traer su arquitectura al frente
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {PRODUCTS_CATALOG.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveDeckIndex(idx)}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-all ${
                      activeDeckIndex === idx
                        ? 'bg-surface-ivory text-[#050608] border-surface-ivory font-semibold'
                        : 'bg-surface text-text-secondary border-border hover:text-text-primary'
                    }`}
                  >
                    0{idx + 1} · {p.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Articulated 3D Fanning Stage */}
            <div className="relative min-h-[420px] flex items-center justify-center py-6">
              {PRODUCTS_CATALOG.map((prod, idx) => {
                const offset = idx - activeDeckIndex;
                const isCenter = offset === 0;
                const rotateZ = offset * 9;
                const translateX = offset * 145;
                const translateY = Math.abs(offset) * 26;
                const scale = isCenter ? 1 : 0.9;
                const zIndex = 30 - Math.abs(offset) * 10;

                const themeBorder =
                  prod.slug === 'zenithpulse'
                    ? 'border-amber-500/50'
                    : prod.slug === 'alvryx-works'
                    ? 'border-emerald-500/50'
                    : 'border-sky-500/50';

                const themeAccentText =
                  prod.slug === 'zenithpulse'
                    ? 'text-domain-zenith'
                    : prod.slug === 'alvryx-works'
                    ? 'text-domain-works'
                    : 'text-domain-coldgas';

                return (
                  <motion.div
                    key={prod.id}
                    onClick={() => setActiveDeckIndex(idx)}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotateZ,
                      scale,
                      opacity: isCenter ? 1 : 0.68,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.9 }}
                    style={{ zIndex }}
                    className={`w-full max-w-lg rounded-xl border ${
                      isCenter ? themeBorder : 'border-border'
                    } bg-[#0D1119] p-6 sm:p-8 shadow-architectural cursor-pointer select-none ${
                      isCenter ? 'relative' : 'hidden md:block md:absolute'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
                      <span className={`font-mono text-xs font-bold uppercase ${themeAccentText}`}>
                        0{idx + 1} // {prod.category}
                      </span>
                      <Badge
                        variant={
                          prod.slug === 'zenithpulse'
                            ? 'amber'
                            : prod.slug === 'alvryx-works'
                            ? 'emerald'
                            : 'neutral'
                        }
                      >
                        v{prod.version}
                      </Badge>
                    </div>

                    <h4 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                      {prod.title}
                    </h4>
                    <p className={`font-mono text-xs mt-1 ${themeAccentText}`}>{prod.tagline}</p>

                    <p className="text-sm text-text-secondary leading-relaxed my-4">
                      {prod.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 my-5">
                      {prod.highlights.map((h) => (
                        <div key={h.label} className="p-2.5 rounded bg-background border border-border">
                          <span className="font-mono text-[10px] text-text-tertiary block uppercase">
                            {h.label}
                          </span>
                          <span className="font-mono text-xs font-bold text-text-primary">
                            {h.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                      <Link href={`/products/${prod.slug}`}>
                        <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                          Abrir Ficha Técnica
                        </Button>
                      </Link>
                      <span className="font-mono text-[11px] text-text-tertiary">
                        {prod.sizeFormatted}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* MODE 1: BESPOKE INTERACTIVE PRODUCT OBJECTS */
          <motion.div
            key="studio-objects"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-10"
          >
            {/* OBJECT 01: ZENITHPULSE — Acoustic Amber Signature + Live Interactive FFT + X-Ray Reveal Lens */}
            <div className="rounded-xl border border-border surface-depth-dark overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-domain-zenith uppercase tracking-widest font-semibold">
                        <Radio className="w-3.5 h-3.5" />
                        <span>SYS-01 · WINUI 3 NATIVE AUDIO</span>
                      </span>
                      <Badge variant="amber">{zenith.status} · {zenith.version}</Badge>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl font-bold text-text-primary tracking-tight">
                        {zenith.title}
                      </h3>
                      <p className="font-mono text-xs text-domain-zenith mt-1">
                        {zenith.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed">
                      {zenith.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {zenith.highlights.map((h) => (
                        <div
                          key={h.label}
                          className="p-3 rounded-lg bg-background/80 border border-border"
                        >
                          <div className="font-mono text-[10px] text-text-tertiary uppercase">
                            {h.label}
                          </div>
                          <div className="font-mono text-sm font-bold text-text-primary mt-0.5">
                            {h.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 mt-8 border-t border-border space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link href={`/products/${zenith.slug}`}>
                        <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                          Inspeccionar Dossier
                        </Button>
                      </Link>
                      <Button
                        variant="secondary"
                        disabled
                        leftIcon={<Lock className="w-3.5 h-3.5 text-amber-400" />}
                      >
                        Build Debug Resguardada
                      </Button>
                    </div>
                    <p className="font-mono text-[11px] text-text-tertiary leading-relaxed">
                      SHA-256: <span className="text-text-secondary">{zenith.sha256?.slice(0, 32)}…</span>
                    </p>
                  </div>
                </div>

                {/* Right 7 Cols: Interactive FFT Window Switcher + Reveal Lens */}
                <div className="lg:col-span-7 p-6 sm:p-8 bg-[#07090E] flex flex-col justify-between space-y-4">
                  {/* Interactive Window Filter Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-surface border border-border">
                    <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                      <Sliders className="w-3.5 h-3.5 text-domain-zenith" />
                      <span>VENTANA FFT:</span>
                      {(['blackman', 'hann', 'flattop'] as const).map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setFftWindow(w)}
                          className={`px-2 py-0.5 rounded text-[11px] uppercase transition-colors ${
                            fftWindow === w
                              ? 'bg-domain-zenith text-[#050608] font-bold'
                              : 'bg-background text-text-tertiary hover:text-text-primary'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-domain-zenith">
                      {hoveredBin !== null
                        ? `BIN #${hoveredBin + 1}: ${(hoveredBin + 1) * 125} Hz · ${(
                            -42 +
                            baseBins[hoveredBin] * 0.28
                          ).toFixed(1)} dBFS`
                        : 'PASA EL CURSOR POR EL ESPECTRO'}
                    </span>
                  </div>

                  <RevealLens
                    primaryLabel="CAPA 01: ANALIZADOR ESPECTRAL WINUI 3 INTERACTIVO"
                    revealLabel="CAPA 02: PIPELINE DMA WASAPI & CHECKSUM SHA-256"
                    primaryLayer={
                      <div className="p-6 min-h-[310px] flex flex-col justify-between bg-[#090C12]">
                        <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs">
                          <span className="text-text-primary font-semibold">
                            ZENITHPULSE HUD // {fftWindow.toUpperCase()} 2048-BIN FFT
                          </span>
                          <span className="text-emerald-400">0.78ms FRAME TIME</span>
                        </div>

                        <div className="my-5">
                          <svg
                            viewBox="0 0 560 145"
                            className="w-full h-auto"
                            role="img"
                            aria-label="Analizador espectral interactivo de ZenithPulse"
                          >
                            <rect width="560" height="145" fill="#050608" stroke="#1D222D" rx="4" />
                            {baseBins.map((rawH, i) => {
                              const barH = Math.round(rawH * windowMultiplier);
                              const isHovered = hoveredBin === i;
                              const isPeak = i >= 4 && i <= 14;
                              return (
                                <rect
                                  key={i}
                                  x={16 + i * 16.5}
                                  y={132 - barH}
                                  width="11"
                                  height={barH}
                                  rx="1.5"
                                  onMouseEnter={() => setHoveredBin(i)}
                                  className="cursor-pointer transition-all duration-150"
                                  fill={
                                    isHovered
                                      ? '#F4F1EA'
                                      : isPeak
                                      ? '#E58E3C'
                                      : '#262D3D'
                                  }
                                />
                              );
                            })}
                            <line
                              x1="12"
                              y1="42"
                              x2="548"
                              y2="42"
                              stroke="#E58E3C"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                          </svg>
                        </div>

                        <div className="grid grid-cols-3 gap-3 font-mono text-[11px]">
                          <div className="p-2.5 rounded bg-background border border-border">
                            <span className="text-text-tertiary block">CAPTURA</span>
                            <span className="text-text-primary">WASAPI Loopback</span>
                          </div>
                          <div className="p-2.5 rounded bg-background border border-border">
                            <span className="text-text-tertiary block">COMPOSICIÓN</span>
                            <span className="text-text-primary">DirectX 12 HUD</span>
                          </div>
                          <div className="p-2.5 rounded bg-background border border-border">
                            <span className="text-text-tertiary block">RUNTIME</span>
                            <span className="text-text-primary">.NET 8 Native x64</span>
                          </div>
                        </div>
                      </div>
                    }
                    revealLayer={
                      <div className="p-6 min-h-[310px] flex flex-col justify-between bg-[#100D0A] border-2 border-domain-zenith/60">
                        <div className="flex items-center justify-between border-b border-domain-zenith/40 pb-3 font-mono text-xs">
                          <span className="text-domain-zenith font-bold">
                            ARQUITECTURA DE MEMORIA &amp; VERIFICACIÓN PE/MZ
                          </span>
                          <span className="text-text-primary">X-RAY INSPECTION</span>
                        </div>

                        <div className="my-4">
                          <svg viewBox="0 0 560 135" className="w-full h-auto">
                            <rect
                              width="560"
                              height="135"
                              fill="#050608"
                              stroke="#E58E3C"
                              strokeWidth="1"
                              rx="4"
                            />
                            <rect x="20" y="36" width="140" height="64" rx="4" fill="#11151E" stroke="#E58E3C" />
                            <text
                              x="90"
                              y="64"
                              fill="#F4F2ED"
                              fontSize="10"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              WASAPI RING BUFFER
                            </text>
                            <text
                              x="90"
                              y="82"
                              fill="#E58E3C"
                              fontSize="9"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              Zero-Copy DMA
                            </text>

                            <line x1="160" y1="68" x2="210" y2="68" stroke="#E58E3C" strokeWidth="2" />

                            <rect x="210" y="36" width="140" height="64" rx="4" fill="#11151E" stroke="#E58E3C" />
                            <text
                              x="280"
                              y="64"
                              fill="#F4F2ED"
                              fontSize="10"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              SIMD AVX2 FFT
                            </text>
                            <text
                              x="280"
                              y="82"
                              fill="#E58E3C"
                              fontSize="9"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              2048 Bins &lt;0.4ms
                            </text>

                            <line x1="350" y1="68" x2="400" y2="68" stroke="#10B981" strokeWidth="2" />

                            <rect x="400" y="36" width="140" height="64" rx="4" fill="#11151E" stroke="#10B981" />
                            <text
                              x="470"
                              y="64"
                              fill="#F4F2ED"
                              fontSize="10"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              PE STREAM GUARD
                            </text>
                            <text
                              x="470"
                              y="82"
                              fill="#10B981"
                              fontSize="9"
                              fontFamily="monospace"
                              textAnchor="middle"
                            >
                              MZ 0x8664 Verified
                            </text>
                          </svg>
                        </div>

                        <div className="p-3 rounded bg-background border border-domain-zenith/40 font-mono text-[11px] space-y-1">
                          <div className="text-domain-zenith">CERTIFIED ARTIFACT CHECKSUM (SHA-256):</div>
                          <div className="text-text-primary break-all">{zenith.sha256}</div>
                        </div>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>

            {/* OBJECTS 02 & 03: ALVRYX WORKS (Emerald Cloud) & COLD-GAS LAB 3D (Cryogenic Cobalt) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* OBJECT 02: Alvryx Works (5 Cols — Emerald Cloud Telemetry Identity) */}
              <SpotlightCard
                as="article"
                enableTilt
                className="lg:col-span-5 rounded-xl border border-border surface-depth-dark p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-domain-works uppercase tracking-wider font-semibold">
                      <span className="w-2 h-2 rounded-full bg-domain-works animate-pulse" />
                      <span>SYS-02 · CLOUD INFRASTRUCTURE</span>
                    </span>
                    <Badge variant="emerald">Operativo · {alvryxWorks.version}</Badge>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-text-primary">
                      {alvryxWorks.title}
                    </h3>
                    <p className="font-mono text-xs text-domain-works mt-1">
                      {alvryxWorks.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {alvryxWorks.description}
                  </p>

                  {/* Live Interactive Health Probe Widget */}
                  <div className="p-4 rounded-lg bg-[#070A0F] border border-emerald-500/30 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-emerald-400 font-semibold">
                        NODO RENDER // srv-dbf5t5jrjlhs73fk1580
                      </span>
                      <button
                        type="button"
                        onClick={triggerCloudProbe}
                        className="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 transition-colors"
                      >
                        {isProbing ? 'Sondeando...' : 'Probar Ping HMAC'}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                      <div className="p-2 rounded bg-background border border-border">
                        <span className="text-[10px] text-text-tertiary block">LATENCIA</span>
                        <span className="text-emerald-400 font-bold">{lastLatency} ms</span>
                      </div>
                      <div className="p-2 rounded bg-background border border-border">
                        <span className="text-[10px] text-text-tertiary block">UPTIME</span>
                        <span className="text-text-primary font-bold">99.98%</span>
                      </div>
                      <div className="p-2 rounded bg-background border border-border">
                        <span className="text-[10px] text-text-tertiary block">SONDEOS</span>
                        <span className="text-text-primary font-bold">#{probeCount} OK</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={alvryxWorks.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="primary"
                      rightIcon={<ArrowUpRight className="w-4 h-4" />}
                    >
                      Abrir Instancia en Render
                    </Button>
                  </a>
                  <Link
                    href={`/products/${alvryxWorks.slug}`}
                    className="text-xs font-mono text-text-secondary hover:text-domain-works transition-colors"
                  >
                    Ficha Técnica →
                  </Link>
                </div>
              </SpotlightCard>

              {/* OBJECT 03: Cold-Gas Lab 3D (7 Cols — Cryogenic Cobalt Identity + Interactive De Laval Nozzle Simulator) */}
              <SpotlightCard
                as="article"
                enableTilt
                className="lg:col-span-7 rounded-xl border border-border surface-depth-dark p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-domain-coldgas uppercase tracking-wider font-semibold">
                      <Gauge className="w-3.5 h-3.5" />
                      <span>SYS-03 · WEBGL PROPULSION SIMULATOR</span>
                    </span>
                    <Badge variant="emerald">Descarga Verificada · v{coldGas.version}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-6 space-y-3">
                      <h3 className="font-display text-2xl font-bold text-text-primary">
                        {coldGas.title}
                      </h3>
                      <p className="font-mono text-xs text-domain-coldgas">
                        {coldGas.tagline}
                      </p>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {coldGas.description}
                      </p>

                      {/* Propellant & Chamber Pressure Interactive Controls */}
                      <div className="p-3.5 rounded-lg bg-[#070A10] border border-sky-500/30 space-y-3 pt-3">
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="text-text-secondary">GAS PROPELENTE:</span>
                          <div className="inline-flex gap-1">
                            {(['N2', 'He', 'Ar'] as const).map((g) => (
                              <button
                                key={g}
                                type="button"
                                onClick={() => setPropellant(g)}
                                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                                  propellant === g
                                    ? 'bg-domain-coldgas text-[#050608] font-bold'
                                    : 'bg-background text-text-secondary hover:text-text-primary'
                                }`}
                              >
                                {g}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between font-mono text-[11px]">
                            <label htmlFor="nozzle-pressure" className="text-text-secondary">
                              Presión de Cámara (P₀):
                            </label>
                            <span className="text-domain-coldgas font-bold">
                              {chamberPressureBar} bar
                            </span>
                          </div>
                          <input
                            id="nozzle-pressure"
                            type="range"
                            min={4}
                            max={24}
                            value={chamberPressureBar}
                            onChange={(e) => setChamberPressureBar(Number(e.target.value))}
                            className="w-full accent-[#38BDF8] cursor-pointer h-1.5"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right 6 Cols: Live Parametric De Laval Nozzle SVG + Real-Time Physics Readout */}
                    <div className="md:col-span-6 bg-[#06080D] rounded-lg border border-border p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] text-text-tertiary">
                        <span>TOBERA DE LAVAL // RK4</span>
                        <span className="text-domain-coldgas">{gasSpecs.name}</span>
                      </div>

                      <svg
                        viewBox="0 0 260 125"
                        className="w-full h-auto"
                        role="img"
                        aria-label="Simulador interactivo de tobera convergente-divergente De Laval"
                      >
                        {/* Supersonic Exhaust Plume (Scales dynamically with Chamber Pressure) */}
                        <polygon
                          points={`96,52 248,${Math.max(12, 34 - chamberPressureBar)} 248,${Math.min(
                            112,
                            90 + chamberPressureBar
                          )} 96,72`}
                          fill={gasSpecs.color}
                          fillOpacity={0.14 + (chamberPressureBar / 24) * 0.16}
                        />
                        {/* Nozzle Walls */}
                        <path
                          d="M 16 24 L 96 50 L 210 18 M 16 100 L 96 74 L 210 106"
                          fill="none"
                          stroke="#F4F2ED"
                          strokeWidth="2.2"
                        />
                        {/* Throat Mach = 1.0 Line */}
                        <line
                          x1="96"
                          y1="16"
                          x2="96"
                          y2="108"
                          stroke={gasSpecs.color}
                          strokeDasharray="3 3"
                        />
                        {/* Centerline Flow */}
                        <path
                          d="M 20 62 L 244 62"
                          stroke={gasSpecs.color}
                          strokeWidth="1.5"
                        />
                        <text
                          x="96"
                          y="12"
                          fill={gasSpecs.color}
                          fontSize="8.5"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          THROAT M=1.0
                        </text>
                        <text
                          x="185"
                          y="56"
                          fill="#F4F2ED"
                          fontSize="8.5"
                          fontFamily="monospace"
                        >
                          M_exit = {gasSpecs.machExit}
                        </text>
                      </svg>

                      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                        <div className="p-2 rounded bg-background border border-border">
                          <span className="text-[10px] text-text-tertiary block">EMPUJE (F)</span>
                          <span className="text-domain-coldgas font-bold">
                            {thrustMilliNewtons} mN
                          </span>
                        </div>
                        <div className="p-2 rounded bg-background border border-border">
                          <span className="text-[10px] text-text-tertiary block">IMPULSO (Isp)</span>
                          <span className="text-text-primary font-bold">{gasSpecs.isp} s</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-background/80 border border-border font-mono text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-text-tertiary">SHA-256 ({coldGas.sizeFormatted}):</span>
                    <span className="text-text-secondary truncate">{coldGas.sha256}</span>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href="/api/download/cold-gas-lab">
                      <Button
                        variant="primary"
                        leftIcon={<Download className="w-4 h-4" />}
                      >
                        Descargar Paquete ZIP ({coldGas.sizeFormatted})
                      </Button>
                    </a>
                    <Link href={`/products/${coldGas.slug}`}>
                      <Button variant="secondary">Especificaciones</Button>
                    </Link>
                  </div>
                  <Link
                    href="/docs/cold-gas-lab-guia"
                    className="text-xs font-mono text-text-secondary hover:text-domain-coldgas transition-colors"
                  >
                    Ecuaciones De Laval →
                  </Link>
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
