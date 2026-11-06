'use client';

import React from 'react';
import Link from 'next/link';
import { AlvryxLogo, AlvryxWordmarkSvg } from '@/components/brand/AlvryxLogo';
import { ShieldCheck, ArrowUpRight, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#050608] border-t border-border text-text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Architectural Status Bar */}
        <div className="py-10 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>SOVEREIGN SYSTEMS &amp; ADVANCED ENGINEERING · ALVRYX</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              ALVRYX desarrolla software nativo de alto rendimiento, simuladores físicos y herramientas de infraestructura MCP.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-text-secondary">
            <Link
              href="/downloads#verifier"
              className="px-3.5 py-2 rounded-md bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>VERIFICADOR SHA-256 LOCAL</span>
            </Link>
            <Link
              href="/brand"
              className="px-3.5 py-2 rounded-md bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright inline-flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>DOSSIER DE MARCA ALVRYX</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation Matrix */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & Authorship Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-5 pr-4">
            <AlvryxLogo variant="horizontal" size={32} showSubtitle />
            <p className="text-sm text-text-secondary leading-relaxed max-w-md">
              <strong className="text-text-primary font-semibold">ALVRYX</strong> es una empresa tecnológica especializada en ingeniería de sistemas soberanos, computación determinista y herramientas de infraestructura para agentes de inteligencia artificial.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs font-mono text-text-tertiary">
              <span className="px-2.5 py-1 rounded bg-surface border border-border text-text-secondary">
                Empresa: ALVRYX
              </span>
              <span className="px-2.5 py-1 rounded bg-surface border border-border text-text-secondary">
                Ingeniería Soberana
              </span>
            </div>
          </div>

          {/* Column 1: Products */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/products"
                  className="hover:text-text-primary transition-colors font-medium text-text-primary"
                >
                  Catálogo de Productos
                </Link>
              </li>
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
                <Link
                  href="/products/cold-gas-lab"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-domain-coldgas" />
                  <span>Cold-Gas Lab 3D</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/products/alvryx-works"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-domain-works" />
                  <span>Alvryx Works</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/products/pretext"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                  <span>Pretext Engine</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Projects & Research */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              Projects
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/projects"
                  className="hover:text-text-primary transition-colors font-medium text-text-primary"
                >
                  Todos los Proyectos
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/arc-token-studio"
                  className="hover:text-text-primary transition-colors"
                >
                  Arc Token Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/pretext-userland-layout"
                  className="hover:text-text-primary transition-colors"
                >
                  Pretext Layout Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/lattice-physics-canvas"
                  className="hover:text-text-primary transition-colors"
                >
                  De Laval &amp; RK4 Solver
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/portal-orbital-spec"
                  className="hover:text-text-primary transition-colors"
                >
                  Sistema Geométrico N×A
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ecosystem & Knowledge */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link href="/" className="hover:text-text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-text-primary transition-colors">
                  About ALVRYX Technologies
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="hover:text-text-primary transition-colors">
                  Downloads
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-text-primary transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-text-primary transition-colors">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-text-primary transition-colors">
                  Blog Editorial
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Support, Brand & Account */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-text-primary font-bold">
              Support &amp; Access
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link href="/support" className="hover:text-text-primary transition-colors">
                  Support Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-text-primary transition-colors">
                  Contact Engineering
                </Link>
              </li>
              <li>
                <Link href="/brand" className="hover:text-text-primary transition-colors">
                  Brand &amp; Identity
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-text-primary transition-colors font-medium text-text-primary"
                >
                  Login / Account →
                </Link>
              </li>
              <li>
                <a
                  href="https://alvryx-works.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors inline-flex items-center gap-1 text-xs text-text-tertiary"
                >
                  <span>Alvryx Works Live</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Signature Bar: ALVRYX Corporate Identity */}
        <div className="py-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <AlvryxWordmarkSvg height={20} color="#F8FAFC" />
            <span className="text-border-bright">·</span>
            <span className="font-mono text-xs text-text-secondary">
              &copy; {new Date().getFullYear()} <strong className="text-text-primary">ALVRYX Technologies</strong>. Todos los derechos reservados.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-text-tertiary">
            <Link href="/privacy" className="hover:text-text-secondary transition-colors">
              Privacidad
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-text-secondary transition-colors">
              Términos
            </Link>
            <span>·</span>
            <span className="text-emerald-400">0% TELEMETRÍA COMERCIAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
