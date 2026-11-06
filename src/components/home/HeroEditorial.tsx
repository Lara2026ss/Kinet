'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Compass,
  Radio,
  Cloud,
  Gauge,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { KineticHeading } from '@/components/interaction/KineticText';

const INTRO_STORAGE_KEY = 'alvryx_hero_choreography_done_v40';

interface HeroEcosystemNode {
  id: 'zenithpulse' | 'alvryx-works' | 'cold-gas-lab' | 'sha256-vault';
  code: string;
  title: string;
  domain: string;
  color: string;
  badgeText: string;
  summary: string;
  metrics: { label: string; value: string }[];
  href: string;
  cta: string;
  cx: number;
  cy: number;
}

const HERO_NODES: HeroEcosystemNode[] = [
  {
    id: 'zenithpulse',
    code: 'APLICACIÓN WINDOWS',
    title: 'ZenithPulse',
    domain: 'WinUI 3 · WASAPI Loopback · C# .NET 8',
    color: '#E58E3C',
    badgeText: 'BETA',
    summary:
      'Captura de audio en modo exclusivo mediante WASAPI y analizador espectral Blackman-Harris de 2048 bins con aceleración por hardware.',
    metrics: [
      { label: 'ESTADO', value: 'Beta pública' },
      { label: 'TAMAÑO', value: '510 KB' },
      { label: 'VERSIÓN', value: 'v0.9.4' },
    ],
    href: '/products/zenithpulse',
    cta: 'Inspeccionar ZenithPulse',
    cx: 118,
    cy: 86,
  },
  {
    id: 'alvryx-works',
    code: 'SERVICIO EN NUBE',
    title: 'Alvryx Works',
    domain: 'Render Cloud · Fastify · REST API',
    color: '#10B981',
    badgeText: 'EN LÍNEA',
    summary:
      'Servicio operativo en la nube para supervisión de estado, orquestación de webhooks y telemetría de infraestructura.',
    metrics: [
      { label: 'ESTADO', value: 'Operativo' },
      { label: 'PLATAFORMA', value: 'Render Cloud' },
      { label: 'VERSIÓN', value: 'v1.4.2' },
    ],
    href: '/products/alvryx-works',
    cta: 'Explorar Alvryx Works',
    cx: 372,
    cy: 86,
  },
  {
    id: 'cold-gas-lab',
    code: 'SIMULADOR FÍSICO',
    title: 'Cold-Gas Lab 3D',
    domain: 'Three.js / WebGL · Integrador RK4',
    color: '#38BDF8',
    badgeText: 'LABORATORIO',
    summary:
      'Simulador aerotermodinámico de toberas isentrópicas y dinámica orbital con paquete portable descargable.',
    metrics: [
      { label: 'ESTADO', value: 'Verificado' },
      { label: 'TAMAÑO', value: '214 KB ZIP' },
      { label: 'VERSIÓN', value: 'v1.2.0' },
    ],
    href: '/products/cold-gas-lab',
    cta: 'Abrir Cold-Gas Lab 3D',
    cx: 118,
    cy: 268,
  },
  {
    id: 'sha256-vault',
    code: 'SEGURIDAD CRIPTOGRÁFICA',
    title: 'Verificador SHA-256',
    domain: 'Web Crypto API · Validación Local',
    color: '#C86D51',
    badgeText: 'SHA-256',
    summary:
      'Verificación de integridad de archivos directamente en el navegador mediante sumas criptográficas calculadas en memoria.',
    metrics: [
      { label: 'ALGORITMO', value: 'SHA-256' },
      { label: 'CÓMPUTO', value: 'En navegador' },
      { label: 'PRIVACIDAD', value: '100% Local' },
    ],
    href: '/downloads#verifier',
    cta: 'Abrir Verificador SHA-256',
    cx: 372,
    cy: 268,
  },
];

export function HeroEditorial() {
  const prefersReducedMotion = useReducedMotion();
  const [skipFullIntro, setSkipFullIntro] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [activeNodeId, setActiveNodeId] = useState<HeroEcosystemNode['id']>('zenithpulse');

  const activeNode = HERO_NODES.find((n) => n.id === activeNodeId) || HERO_NODES[0];

  // Pointer coordinates normalized [-1, 1] inside the interactive architectural field
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const pixelX = useMotionValue(245);
  const pixelY = useMotionValue(177);

  // Frame-rate independent critically damped springs
  const smoothX = useSpring(normX, { stiffness: 260, damping: 30, mass: 0.9 });
  const smoothY = useSpring(normY, { stiffness: 260, damping: 30, mass: 0.9 });
  const cursorSvgX = useSpring(pixelX, { stiffness: 340, damping: 34, mass: 0.75 });
  const cursorSvgY = useSpring(pixelY, { stiffness: 340, damping: 34, mass: 0.75 });

  const velX = useVelocity(smoothX);
  const velY = useVelocity(smoothY);
  const velocityMagnitude = useTransform([velX, velY], ([vx, vy]) =>
    Math.min(1, Math.hypot(Number(vx) || 0, Number(vy) || 0) / 3.5)
  );

  // Multi-layer spatial parallax displacements
  const outerGridX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const outerGridY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const nodesLayerX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const nodesLayerY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const coreHubX = useTransform(smoothX, [-1, 1], [14, -14]);
  const coreHubY = useTransform(smoothY, [-1, 1], [10, -10]);
  const vectorOpacity = useTransform(velocityMagnitude, [0, 1], [0.35, 0.92]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') {
        setSkipFullIntro(true);
      } else {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      }
    } catch {}
  }, []);

  const handleFieldPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !fieldRef.current) return;
    const rect = fieldRef.current.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const nx = (lx / rect.width - 0.5) * 2;
    const ny = (ly / rect.height - 0.5) * 2;

    normX.set(Math.max(-1, Math.min(1, nx)));
    normY.set(Math.max(-1, Math.min(1, ny)));
    pixelX.set((lx / rect.width) * 490);
    pixelY.set((ly / rect.height) * 354);

    fieldRef.current.style.setProperty('--spotlight-x', `${lx}px`);
    fieldRef.current.style.setProperty('--spotlight-y', `${ly}px`);
    fieldRef.current.style.setProperty('--spotlight-active', '1');
  };

  const handleFieldPointerLeave = () => {
    normX.set(0);
    normY.set(0);
    pixelX.set(245);
    pixelY.set(177);
    if (fieldRef.current) {
      fieldRef.current.style.setProperty('--spotlight-active', '0');
    }
  };

  const introDelay = skipFullIntro || prefersReducedMotion ? 0 : 0.06;

  return (
    <section className="relative w-full border-b border-border bg-[#08080B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split Composition (7 Cols Editorial Monument / 5 Cols Interactive Node Topology) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-border">
          {/* LEFT COLUMN (7 Cols): Editorial Monument, Headline & Actions */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 xl:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border bg-architectural-grid">
            <div className="space-y-8">
              {/* Stage 1: Distintivo de identidad y jerarquía corporativa */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: introDelay, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-elevated/90 border border-white/10 text-xs font-mono shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-text-primary font-semibold">ALVRYX</span>
                <span className="text-text-tertiary">·</span>
                <span className="text-text-secondary text-[11px] uppercase tracking-wider">
                  Sovereign Systems &amp; Engineering
                </span>
              </motion.div>

              {/* Stage 2: Monumental Editorial Headline */}
              <div className="space-y-5">
                <KineticHeading
                  as="h1"
                  delay={introDelay + 0.12}
                  accentWords={['soberanos', 'avanzada.']}
                  text="Sistemas soberanos e ingeniería de computación avanzada."
                  className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-text-primary tracking-[-0.035em] leading-[1.06]"
                />

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: introDelay + 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl"
                >
                  <strong className="text-text-primary font-semibold">ALVRYX</strong> desarrolla software nativo de alto rendimiento, simuladores físicos en tiempo real, suites de infraestructura MCP y distribución verificable con criptografía SHA-256.
                </motion.p>
              </div>
            </div>

            {/* Stage 3: High-Contrast Ivory Primary CTA & Domain Quick-Access Pills */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: introDelay + 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="pt-10 mt-10 border-t border-border space-y-6"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <Link href="/products">
                  <Button
                    variant="primary"
                    size="lg"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Explorar Ecosistema
                  </Button>
                </Link>

                <Link href="/downloads">
                  <Button
                    variant="secondary"
                    size="lg"
                    leftIcon={<Download className="w-4 h-4 text-domain-coldgas" />}
                  >
                    Centro de Descargas
                  </Button>
                </Link>

                <Link href="/projects">
                  <Button
                    variant="outline"
                    size="lg"
                    leftIcon={<Compass className="w-4 h-4 text-accent" />}
                  >
                    Laboratorio &amp; Pretext
                  </Button>
                </Link>
              </div>

              {/* Domain Status Strip with Distinct Functional Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
                <Link
                  href="/products/zenithpulse"
                  onMouseEnter={() => setActiveNodeId('zenithpulse')}
                  className="group p-3 rounded-lg bg-surface/80 hover:bg-surface-elevated border border-border hover:border-amber-500/50 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] text-domain-zenith uppercase">
                    <span>01 · DESKTOP</span>
                    <Radio className="w-3 h-3" />
                  </div>
                  <div className="text-text-primary font-semibold mt-1 group-hover:text-white">
                    ZenithPulse FFT
                  </div>
                </Link>

                <Link
                  href="/products/alvryx-works"
                  onMouseEnter={() => setActiveNodeId('alvryx-works')}
                  className="group p-3 rounded-lg bg-surface/80 hover:bg-surface-elevated border border-border hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] text-domain-works uppercase">
                    <span>02 · CLOUD LIVE</span>
                    <Cloud className="w-3 h-3" />
                  </div>
                  <div className="text-text-primary font-semibold mt-1 group-hover:text-white">
                    Alvryx Works
                  </div>
                </Link>

                <Link
                  href="/products/cold-gas-lab"
                  onMouseEnter={() => setActiveNodeId('cold-gas-lab')}
                  className="group p-3 rounded-lg bg-surface/80 hover:bg-surface-elevated border border-border hover:border-sky-500/50 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] text-domain-coldgas uppercase">
                    <span>03 · WEBGL SIM</span>
                    <Gauge className="w-3 h-3" />
                  </div>
                  <div className="text-text-primary font-semibold mt-1 group-hover:text-white">
                    Cold-Gas Lab 3D
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (5 Cols): Pointer-Reactive Ecosystem Node Mesh & Morphing Inspector */}
          <div
            ref={fieldRef}
            onPointerMove={handleFieldPointerMove}
            onPointerLeave={handleFieldPointerLeave}
            className="lg:col-span-5 spotlight-surface flex flex-col justify-between bg-[#080A0F] p-4 sm:p-6 lg:p-5 xl:p-8 relative overflow-hidden"
          >
            {/* Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full transition-colors duration-300"
                  style={{ backgroundColor: activeNode.color }}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-primary font-semibold">
                  COMPONENTES DEL SISTEMA
                </span>
              </div>
              <span className="font-mono text-[10px] text-text-secondary px-2 py-0.5 rounded bg-surface border border-border">
                4 MÓDULOS
              </span>
            </div>

            {/* Interactive SVG Node Mesh (Inspired by X Reference #3: Orbital Node Topology) */}
            <div className="relative z-10 my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 490 354"
                className="w-full h-auto max-h-[310px] select-none overflow-visible"
                role="img"
                aria-label="Grafo interactivo de nodos de la plataforma ALVRYX"
              >
                {/* Outer Architectural Coordinate Frame */}
                <motion.g style={{ x: outerGridX, y: outerGridY }}>
                  <rect
                    x="16"
                    y="14"
                    width="458"
                    height="326"
                    rx="10"
                    fill="#050608"
                    fillOpacity="0.7"
                    stroke="#1D222D"
                  />
                  <circle
                    cx="245"
                    cy="177"
                    r="116"
                    fill="none"
                    stroke="#1D222D"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="245"
                    cy="177"
                    r="64"
                    fill="none"
                    stroke="#1D222D"
                  />
                  <line x1="245" y1="20" x2="245" y2="334" stroke="#151922" />
                  <line x1="24" y1="177" x2="466" y2="177" stroke="#151922" />
                </motion.g>

                {/* Live Pointer Elastic Tether Line */}
                <motion.line
                  x1="245"
                  y1="177"
                  x2={cursorSvgX}
                  y2={cursorSvgY}
                  stroke={activeNode.color}
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  style={{ opacity: vectorOpacity }}
                />

                {/* Orbital Connection Lines & Interactive Satellite Nodes */}
                <motion.g style={{ x: nodesLayerX, y: nodesLayerY }}>
                  {HERO_NODES.map((node) => {
                    const isSelected = node.id === activeNodeId;
                    return (
                      <g key={`link-${node.id}`}>
                        <path
                          d={`M 245 177 L ${node.cx} ${node.cy}`}
                          stroke={isSelected ? node.color : '#262D3D'}
                          strokeWidth={isSelected ? '2.2' : '1.2'}
                          strokeDasharray={isSelected ? 'none' : '4 4'}
                        />
                        {isSelected && (
                          <circle
                            cx={(245 + node.cx) / 2}
                            cy={(177 + node.cy) / 2}
                            r="3.5"
                            fill={node.color}
                          />
                        )}
                      </g>
                    );
                  })}

                  {HERO_NODES.map((node) => {
                    const isSelected = node.id === activeNodeId;
                    const boxW = 152;
                    const boxH = 58;
                    const x = node.cx - boxW / 2;
                    const y = node.cy - boxH / 2;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${x}, ${y})`}
                        onMouseEnter={() => setActiveNodeId(node.id)}
                        onClick={() => setActiveNodeId(node.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspeccionar nodo ${node.title}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveNodeId(node.id);
                          }
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          width={boxW}
                          height={boxH}
                          rx="8"
                          fill={isSelected ? '#121722' : '#0B0D12'}
                          stroke={isSelected ? node.color : '#262D3D'}
                          strokeWidth={isSelected ? '1.8' : '1.1'}
                        />
                        <circle
                          cx="16"
                          cy="18"
                          r="4"
                          fill={isSelected ? node.color : '#666E7E'}
                        />
                        <text
                          x="26"
                          y="21"
                          fill={isSelected ? node.color : '#9BA2B0'}
                          fontSize="8.5"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {node.badgeText}
                        </text>
                        <text
                          x="14"
                          y="41"
                          fill="#F4F2ED"
                          fontSize="11.5"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {node.title}
                        </text>
                      </g>
                    );
                  })}
                </motion.g>

                {/* Central Counter-Moving ALVRYX Sovereign Kernel */}
                <motion.g style={{ x: coreHubX, y: coreHubY }}>
                  <circle
                    cx="245"
                    cy="177"
                    r="44"
                    fill="#050C1A"
                    stroke="#2563EB"
                    strokeWidth="2"
                  />
                  <circle
                    cx="245"
                    cy="177"
                    r="48"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.6"
                  />
                  {/* Isotipo canónico ALVRYX */}
                  <image
                    href="/brand/alvryx-isotype-original.png"
                    x="215"
                    y="157"
                    width="60"
                    height="40"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </motion.g>
              </svg>
            </div>

            {/* Bottom Floating Inspector Card with Morphing State (Inspired by Veyra & UIArc) */}
            <div className="relative z-10 space-y-3">
              {/* Quick Node Selector Tabs */}
              <div className="grid grid-cols-4 gap-1.5 p-1 rounded-lg bg-background border border-border">
                {HERO_NODES.map((n) => {
                  const active = n.id === activeNodeId;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setActiveNodeId(n.id)}
                      className={`relative py-2 px-2 rounded font-mono text-[10px] sm:text-xs truncate transition-colors z-10 min-h-[42px] sm:min-h-[44px] flex items-center justify-center ${
                        active
                          ? 'text-[#050608] font-bold'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-node-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className="absolute inset-0 rounded bg-surface-ivory -z-10"
                        />
                      )}
                      {n.title.split(' ')[0]}
                    </button>
                  );
                })}
              </div>

              {/* Morphing Telemetry Readout Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="p-4 rounded-xl bg-surface-elevated/90 backdrop-blur-md border border-border-bright space-y-3 shadow-architectural"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider font-bold"
                      style={{ color: activeNode.color }}
                    >
                      {activeNode.code}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>VERIFICADO</span>
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-base font-bold text-text-primary">
                      {activeNode.title}
                    </div>
                    <div className="font-mono text-[11px] text-text-secondary">
                      {activeNode.domain}
                    </div>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed">
                    {activeNode.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {activeNode.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-2 rounded bg-background/90 border border-border font-mono"
                      >
                        <div className="text-[9px] text-text-tertiary uppercase">{m.label}</div>
                        <div className="text-[11px] font-bold text-text-primary mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between">
                    <Link
                      href={activeNode.href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-primary hover:underline"
                    >
                      <span>{activeNode.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" style={{ color: activeNode.color }} />
                    </Link>
                    <ShieldCheck className="w-4 h-4 text-text-tertiary" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
