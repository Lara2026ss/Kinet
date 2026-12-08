'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { KinetLogo } from './KinetLogo';

const NAV_LINKS = [
  { href: '/welcome', label: 'Inicio' },
  { href: '/features', label: 'Funciones' },
  { href: '/gyms', label: 'Gimnasios' },
  { href: '/community', label: 'Comunidad' },
  { href: '/download', label: 'Celular y PC' },
];

export function KineticSiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-white text-[#18181B] flex flex-col">
      {/* Top Flagship Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#F1F3F5]">
        <div className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href="/welcome" className="shrink-0">
            <KinetLogo size={30} showWordmark accentColor="#FF4D1C" />
          </Link>

          <nav aria-label="Navegación web de Kinetic" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-[#FAFAFB] text-[#18181B] border border-[#EAECEF]'
                      : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#FAFAFB]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/api/auth/google"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border border-[#EAECEF] bg-white hover:bg-[#FAFAFB] text-xs font-medium text-[#18181B] transition-colors"
            >
              <span>Google</span>
            </a>
            <Link
              href="/"
              className="kinet-tactile-btn inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#FF4D1C] text-white text-xs sm:text-[13px] font-medium"
            >
              <span>Abrir app</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Mobile horizontal sub-nav */}
        <div className="md:hidden border-t border-[#F1F3F5] px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                  active
                    ? 'bg-[#18181B] text-white'
                    : 'bg-[#FAFAFB] text-[#52525B] border border-[#EAECEF]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Structured Multi-Column Flagship Footer */}
      <footer className="border-t border-[#F1F3F5] bg-[#FAFAFB] mt-16">
        <div className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <KinetLogo size={26} showWordmark accentColor="#FF4D1C" />
            <p className="text-xs text-[#71717A] leading-relaxed">
              Entrenamiento, discos calibrados, gimnasios en Google Maps y grupos reales con videollamada.
            </p>
          </div>
          <div className="space-y-2.5 text-xs">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Producto
            </span>
            <div className="flex flex-col gap-1.5 text-[#52525B]">
              <Link href="/welcome" className="hover:text-[#18181B]">Inicio</Link>
              <Link href="/features" className="hover:text-[#18181B]">Funciones</Link>
              <Link href="/gyms" className="hover:text-[#18181B]">Gimnasios</Link>
              <Link href="/community" className="hover:text-[#18181B]">Comunidad</Link>
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Plataformas
            </span>
            <div className="flex flex-col gap-1.5 text-[#52525B]">
              <Link href="/download" className="hover:text-[#18181B]">Celular (iOS / Android)</Link>
              <Link href="/download" className="hover:text-[#18181B]">Web instantánea</Link>
              <Link href="/download" className="hover:text-[#18181B]">Escritorio (PC)</Link>
              <Link href="/" className="hover:text-[#18181B]">Entrar a la app</Link>
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Cuenta
            </span>
            <div className="flex flex-col gap-1.5 text-[#52525B]">
              <a href="/api/auth/google" className="hover:text-[#18181B]">Iniciar con Google</a>
              <Link href="/" className="hover:text-[#18181B]">Cambiar cuenta</Link>
              <Link href="/privacy" className="hover:text-[#18181B]">Privacidad</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-[#EAECEF]">
          <div className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between text-[11px] font-mono text-[#9CA3AF]">
            <span>© {new Date().getFullYear()} Kinetic</span>
            <span>by ALVRYX</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
