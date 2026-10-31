'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import {
  Search,
  Menu,
  X,
  Layers,
  Cpu,
  Download,
  BookOpen,
  LifeBuoy,
  User,
  History,
  ChevronDown,
  ShieldCheck,
  ArrowUpRight,
  Activity,
} from 'lucide-react';
import { NexoraLogo } from '@/components/brand/NexoraLogo';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { useAuth } from '@/components/auth/AuthContext';
import { cn } from '@/lib/utils/cn';

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { user } = useAuth();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEcosystemMenuOpen, setIsEcosystemMenuOpen] = useState(false);
  const [hoveredNavHref, setHoveredNavHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 35,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsEcosystemMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEcosystemMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsEcosystemMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinks = [
    { code: '01', href: '/products', label: 'Productos', icon: Layers },
    { code: '02', href: '/projects', label: 'Laboratorio', icon: Cpu },
    { code: '03', href: '/downloads', label: 'Descargas', icon: Download },
    { code: '04', href: '/docs', label: 'Docs', icon: BookOpen },
    { code: '05', href: '/changelog', label: 'Versiones', icon: History },
    { code: '06', href: '/about', label: 'Alvryx', icon: User },
  ];

  const domainAccentMap: Record<string, string> = {
    zenithpulse: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
    'alvryx-works': 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
    'cold-gas-lab': 'border-sky-500/40 text-sky-400 bg-sky-500/10',
  };

  return (
    <>
      <header
        style={{ backgroundColor: '#050608' }}
        className={cn(
          'sticky top-0 z-40 w-full bg-[#050608] transition-all duration-300',
          scrolled
            ? 'border-b border-border shadow-[0_14px_36px_-12px_rgba(0,0,0,0.9)]'
            : 'border-b border-border/80'
        )}
      >
        <div
          className={cn(
            'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-[height] duration-200',
            scrolled ? 'h-14' : 'h-16'
          )}
        >
          {/* Left Brand Lockup + Live Ecosystem Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0" ref={dropdownRef}>
            <NexoraLogo variant="horizontal" size={28} showSubtitle />

            {/* Interactive Ecosystem Mega-Menu Trigger */}
            <div className="relative hidden xl:block pl-3 border-l border-border">
              <button
                type="button"
                onClick={() => setIsEcosystemMenuOpen((prev) => !prev)}
                aria-expanded={isEcosystemMenuOpen}
                aria-haspopup="true"
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors border',
                  isEcosystemMenuOpen
                    ? 'bg-surface-elevated text-text-primary border-border-bright'
                    : 'bg-surface/70 text-text-secondary border-border hover:text-text-primary hover:border-border-bright'
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Sistemas</span>
                <ChevronDown
                  className={cn(
                    'w-3 h-3 transition-transform duration-200',
                    isEcosystemMenuOpen && 'rotate-180 text-accent'
                  )}
                />
              </button>

              {/* UIArc-style Animated Ecosystem Flyout */}
              <AnimatePresence>
                {isEcosystemMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.12 } }}
                    transition={{ type: 'spring', stiffness: 440, damping: 34, mass: 0.8 }}
                    className="absolute left-0 mt-3 w-[520px] rounded-xl border border-border-bright bg-[#0A0D14]/98 backdrop-blur-2xl shadow-architectural p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-border font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                      <span>NODOS ACTIVOS DEL ECOSISTEMA NEXORA</span>
                      <span className="text-emerald-400">3 / 3 VERIFICADOS</span>
                    </div>

                    <div className="space-y-2">
                      {PRODUCTS_CATALOG.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          onClick={() => setIsEcosystemMenuOpen(false)}
                          className="group flex items-start justify-between gap-4 p-3 rounded-lg bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright transition-all"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-display text-sm font-bold text-text-primary group-hover:text-white">
                                {prod.title}
                              </span>
                              <span
                                className={cn(
                                  'px-1.5 py-0.5 rounded text-[10px] font-mono border',
                                  domainAccentMap[prod.slug] || 'border-border text-text-secondary'
                                )}
                              >
                                {prod.version}
                              </span>
                            </div>
                            <p className="text-xs text-text-secondary line-clamp-1">
                              {prod.tagline}
                            </p>
                          </div>
                          <span className="font-mono text-[10px] text-text-tertiary group-hover:text-text-primary shrink-0 mt-1">
                            {prod.category} →
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs font-mono">
                      <Link
                        href="/downloads#verifier"
                        onClick={() => setIsEcosystemMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verificador Web Crypto SHA-256</span>
                      </Link>
                      <Link
                        href="/showcase"
                        onClick={() => setIsEcosystemMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 text-accent hover:underline"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        <span>Showcase &amp; Physics Lab →</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center UIArc Morphing Pill Navigation */}
          <nav
            aria-label="Navegación Principal"
            onMouseLeave={() => setHoveredNavHref(null)}
            className="hidden lg:flex items-center p-1 rounded-lg bg-surface/90 border border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              const isHovered = hoveredNavHref === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor="navigation"
                  onMouseEnter={() => setHoveredNavHref(link.href)}
                  onFocus={() => setHoveredNavHref(link.href)}
                  className={cn(
                    'relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap z-10',
                    isActive
                      ? 'text-[#050608] font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {/* Active Morphing Pill (High-Contrast Ivory Pill instead of orange/gray) */}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'navbar-active-indicator'}
                      transition={{
                        type: 'spring',
                        stiffness: 460,
                        damping: 35,
                        mass: 0.75,
                      }}
                      className="absolute inset-0 rounded-md bg-surface-ivory shadow-sm -z-10"
                    />
                  )}

                  {/* Subtle Hover Sliding Pill when not active */}
                  {!isActive && isHovered && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'navbar-hover-indicator'}
                      transition={{
                        type: 'spring',
                        stiffness: 480,
                        damping: 36,
                        mass: 0.6,
                      }}
                      className="absolute inset-0 rounded-md bg-surface-elevated border border-border-bright/60 -z-20"
                    />
                  )}

                  <span
                    className={cn(
                      'font-mono text-[10px] transition-colors',
                      isActive ? 'text-[#9B4E36] font-bold' : 'text-text-tertiary'
                    )}
                  >
                    {link.code}
                  </span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Command Palette + Support + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              aria-label="Abrir paleta de comandos (Ctrl+K)"
              className="group flex items-center gap-2 px-2.5 xl:px-3 py-1.5 rounded-md bg-surface hover:bg-surface-elevated border border-border hover:border-border-bright text-xs text-text-secondary hover:text-text-primary transition-all duration-150 cursor-pointer min-h-[36px]"
            >
              <Search className="w-3.5 h-3.5 text-text-secondary group-hover:text-text-primary transition-colors" />
              <span className="hidden sm:inline font-mono text-[11px]">Buscar...</span>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-background border border-border text-text-tertiary">
                Ctrl K
              </kbd>
            </button>

            <Link
              href="/support"
              className={cn(
                'hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 border min-h-[36px]',
                pathname === '/support'
                  ? 'bg-surface-ivory text-[#050608] border-surface-ivory font-semibold'
                  : 'bg-surface-elevated border-border text-text-primary hover:border-border-bright'
              )}
            >
              <LifeBuoy className="w-3.5 h-3.5 text-accent" />
              <span>Soporte</span>
            </Link>

            {user ? (
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium bg-surface-elevated border border-accent/40 text-text-primary hover:border-accent transition-all min-h-[36px]"
              >
                <div className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-[9px]">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
                <span>Workspace</span>
                {user.role === 'admin' && (
                  <span className="text-[9px] font-mono uppercase text-accent bg-accent/10 px-1 rounded">
                    Admin
                  </span>
                )}
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-text-primary text-background hover:bg-accent hover:text-white transition-all min-h-[36px] shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                <span>Acceso</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden p-2.5 rounded-md bg-surface border border-border text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Subtle Scroll Progress Indicator Line */}
        <motion.div
          className="h-[1.5px] bg-gradient-to-r from-surface-ivory via-accent to-domain-coldgas origin-left"
          style={{ scaleX: smoothScrollProgress }}
        />

        {/* Animated Mobile & Tablet Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden border-t border-border bg-[#07090D] overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border text-[11px] font-mono uppercase tracking-wider text-text-tertiary">
                  <span>Navegación del Ecosistema</span>
                  <span className="text-emerald-400">3 SISTEMAS ACTIVOS</span>
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive =
                      pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-surface-ivory text-[#050608] font-semibold'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            className={cn(
                              'w-4 h-4 shrink-0',
                              isActive ? 'text-[#9B4E36]' : 'text-text-tertiary'
                            )}
                          />
                          <span>{link.label}</span>
                        </div>
                        <span
                          className={cn(
                            'font-mono text-xs',
                            isActive ? 'text-[#050608]/70' : 'text-text-tertiary'
                          )}
                        >
                          {link.code}
                        </span>
                      </Link>
                    );
                  })}

                  <Link
                    href="/support"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
                  >
                    <div className="flex items-center gap-3">
                      <LifeBuoy className="w-4 h-4 shrink-0 text-accent" />
                      <span>Centro de Soporte Técnico</span>
                    </div>
                    <span className="font-mono text-xs text-text-tertiary">07</span>
                  </Link>

                  {user ? (
                    <Link
                      href="/dashboard"
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium border border-accent/40 bg-accent/10 text-accent"
                    >
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 shrink-0 text-accent" />
                        <span>Mi Workspace ({user.name})</span>
                      </div>
                      <span className="font-mono text-xs uppercase">{user.role}</span>
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold bg-text-primary text-background"
                    >
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 shrink-0" />
                        <span>Acceso / Iniciar Sesión</span>
                      </div>
                      <span className="font-mono text-xs">→</span>
                    </Link>
                  )}
                </div>

                {/* Mobile Quick Access to Live Cloud Instance */}
                <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                  <a
                    href="https://alvryx-works.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:underline"
                  >
                    <span>Alvryx Works Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/downloads#verifier"
                    className="font-mono text-xs text-text-secondary hover:text-text-primary"
                  >
                    Verificador SHA-256 →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onToggle={() => setIsCommandOpen((prev) => !prev)}
      />
    </>
  );
}
