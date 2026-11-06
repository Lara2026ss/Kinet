'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EcosystemNode {
  id: string;
  code: string;
  title: string;
  role: string;
  summary: string;
  specs: string[];
  route: string;
  ctaLabel: string;
  svgX: number;
  svgY: number;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'products',
    code: 'PRODUCTOS',
    title: 'Software & Aplicaciones',
    role: 'Ejecución Nativa, Cloud & Simulación',
    summary:
      'Catálogo principal de productos terminados y en beta controlada: ZenithPulse (C# WinUI 3), Alvryx Works (Render Cloud) y Cold-Gas Lab 3D (WebGL).',
    specs: ['WinUI 3 / .NET 8 Unpackaged', 'Fastify Cloud Microservice', 'Integrador Runge-Kutta RK4'],
    route: '/products',
    ctaLabel: 'Abrir Catálogo de Productos',
    svgX: 150,
    svgY: 95,
  },
  {
    id: 'projects',
    code: 'PROYECTOS',
    title: 'Laboratorio de Ingeniería',
    role: 'Investigación Aplicada & Prototipos',
    summary:
      'Experimentos de diseño algorítmico, tokens adaptativos W3C DTCG, físicas en OffscreenCanvas y sistemas de geometría vectorial SVG.',
    specs: ['Arc Token Studio', 'Lattice Physics Canvas', 'Architectural Aperture SVG'],
    route: '/projects',
    ctaLabel: 'Inspeccionar Proyectos',
    svgX: 610,
    svgY: 95,
  },
  {
    id: 'distribution',
    code: 'DISTRIBUCIÓN',
    title: 'Centro de Descargas',
    role: 'Entrega Binaria & Verificación Criptográfica',
    summary:
      'Canal de distribución con validación server-side de cabeceras PE/MZ, URLs firmadas de 15 minutos y calculador local SHA-256 mediante Web Crypto API.',
    specs: ['Stream Guard PE/ZIP', 'GCS V4 Signed URLs', 'Verificador Local SHA-256'],
    route: '/downloads',
    ctaLabel: 'Verificar y Descargar',
    svgX: 150,
    svgY: 315,
  },
  {
    id: 'documentation',
    code: 'DOCUMENTACIÓN',
    title: 'Manuales & Especificaciones',
    role: 'Arquitectura, Ecuaciones & Auditoría',
    summary:
      'Documentación editorial estructurada sobre captura de audio WASAPI, dinámica aerotermodinámica De Laval y verificación criptográfica en terminal.',
    specs: ['Guías PowerShell & UNIX', 'Diagramas de Pipeline FFT', 'Modelos Matemáticos'],
    route: '/docs',
    ctaLabel: 'Consultar Documentación',
    svgX: 610,
    svgY: 315,
  },
  {
    id: 'mcp',
    code: 'SERVICIOS',
    title: 'ALVRYX MCP Suite',
    role: 'Protocolo de Contexto para Agentes',
    summary:
      'Infraestructura de servidores Model Context Protocol para desarrollo soberano, integración con herramientas locales y nubes privadas sin telemetría externa.',
    specs: ['JSON-RPC 2.0 / stdio & SSE', 'Herramientas de Sistema Soberanas', 'Interoperabilidad Multi-Agente'],
    route: '/products/mcp',
    ctaLabel: 'Explorar Suite MCP',
    svgX: 380,
    svgY: 355,
  },
];

export function EcosystemArchitecture() {
  const [selectedId, setSelectedId] = useState<string>('products');
  const activeNode = ECOSYSTEM_NODES.find((n) => n.id === selectedId) || ECOSYSTEM_NODES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface">
      {/* LEFT (7 Cols): Connected Spatial Architecture SVG Diagram */}
      <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border bg-[#0A0C10] flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-accent inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-text-primary font-semibold">
              TOPOLOGÍA ARQUITECTÓNICA DEL ECOSISTEMA
            </span>
          </div>
          <span className="font-mono text-[11px] text-text-tertiary">
            SELECCIONA UN NODO PARA INSPECCIONAR
          </span>
        </div>

        {/* Connected SVG Spatial Architecture */}
        <div className="my-4 w-full overflow-hidden">
          <svg
            viewBox="0 0 760 420"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Mapa arquitectónico que conecta ALVRYX con Productos, Proyectos, Descargas, Documentación y Servicios MCP"
          >
            {/* Background Orthogonal Grid */}
            <g stroke="#181C24" strokeWidth="1">
              <line x1="380" y1="20" x2="380" y2="400" />
              <line x1="40" y1="205" x2="720" y2="205" />
              <rect x="30" y="20" width="700" height="380" fill="none" stroke="#22262E" />
            </g>

            {/* Orthogonal Structural Bus Paths from Central ALVRYX Kernel (380, 195) to all 5 Nodes */}
            {ECOSYSTEM_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const pathD = `M 380 195 L ${node.svgX} 195 L ${node.svgX} ${node.svgY}`;
              return (
                <g key={`bus-${node.id}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSelected ? '#0066FF' : '#2D333F'}
                    strokeWidth={isSelected ? '2.2' : '1.2'}
                  />
                  {isSelected && (
                    <circle cx={node.svgX} cy={195} r="3.5" fill="#0066FF" />
                  )}
                </g>
              );
            })}

            {/* CENTRAL ALVRYX HUB (380, 195) */}
            <g transform="translate(290, 152)">
              <rect
                x="0"
                y="0"
                width="180"
                height="86"
                rx="6"
                fill="#090E1A"
                stroke="#0066FF"
                strokeWidth="2"
              />
              <g transform="translate(16, 21) scale(0.68)">
                <path
                  fill="#0066FF"
                  d="M 12 52 L 28 14 L 38 14 L 54 52 L 42 52 L 39 42 L 27 42 L 24 52 Z M 30 32 L 36 32 L 33 21 Z"
                />
                <path
                  d="M 18 36 Q 33 24 54 18"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
              <text
                x="68"
                y="38"
                fill="#F4F3EF"
                fontSize="14"
                fontWeight="bold"
                fontFamily="sans-serif"
                letterSpacing="1"
              >
                ALVRYX
              </text>
              <text
                x="68"
                y="54"
                fill="#60A5FA"
                fontSize="8.5"
                fontFamily="monospace"
              >
                CORE PLATFORM
              </text>
              <text
                x="68"
                y="67"
                fill="#94A3B8"
                fontSize="8"
                fontFamily="monospace"
              >
                TECHNOLOGIES
              </text>
            </g>

            {/* 5 Interactive Architectural Nodes */}
            {ECOSYSTEM_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const boxW = 196;
              const boxH = 64;
              const boxX = node.svgX - boxW / 2;
              const boxY = node.svgY - boxH / 2;

              return (
                <g
                  key={node.id}
                  transform={`translate(${boxX}, ${boxY})`}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspeccionar nodo ${node.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  <rect
                    width={boxW}
                    height={boxH}
                    fill={isSelected ? '#191D24' : '#0E1014'}
                    stroke={isSelected ? '#C86D51' : '#2A303C'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                  />
                  <rect
                    x="0"
                    y="0"
                    width="4"
                    height={boxH}
                    fill={isSelected ? '#C86D51' : '#2A303C'}
                  />
                  <text
                    x="14"
                    y="22"
                    fill={isSelected ? '#C86D51' : '#8E9299'}
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {node.code}
                  </text>
                  <text
                    x="14"
                    y="42"
                    fill="#F4F3EF"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {node.title}
                  </text>
                  <text
                    x="14"
                    y="55"
                    fill="#9EA3AE"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    {node.route}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Quick Node Selector Bar for Mobile / Keyboard */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border">
          {ECOSYSTEM_NODES.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={`btn-${node.id}`}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`px-3 py-1.5 text-xs font-mono transition-colors border ${
                  active
                    ? 'bg-accent text-[#08090B] border-accent font-semibold'
                    : 'bg-surface text-text-secondary border-border hover:text-text-primary'
                }`}
              >
                {node.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT (5 Cols): Active Stratum Dossier & Direct Route Action */}
      <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-surface">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">
              {activeNode.code}
            </span>
            <span className="font-mono text-xs px-2 py-0.5 bg-background border border-border text-text-secondary">
              RUTA: {activeNode.route}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-text-primary">
              {activeNode.title}
            </h3>
            <p className="font-mono text-xs text-accent">{activeNode.role}</p>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">
            {activeNode.summary}
          </p>

          <div className="space-y-2.5 pt-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary">
              ESPECIFICACIONES VERIFICADAS DEL MÓDULO
            </div>
            <ul className="space-y-2">
              {activeNode.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2.5 px-3 py-2 bg-background border border-border text-xs font-mono text-text-primary"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="pt-8 mt-8 border-t border-border flex items-center justify-between gap-4">
          <Link href={activeNode.route} className="w-full">
            <Button
              variant="primary"
              size="lg"
              className="w-full justify-between"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {activeNode.ctaLabel}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
