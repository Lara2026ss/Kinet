'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  Home,
  Sparkles,
  FileText,
  Mail,
  Compass,
} from 'lucide-react';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { useAuth } from '@/components/auth/AuthContext';
import { cn } from '@/lib/utils/cn';

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { user } = useAuth();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isTouchDrawerOpen, setIsTouchDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'ecosystem' | 'resources' | null>(null);
  const [hoveredNavHref, setHoveredNavHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const ecosystemDropdownRef = useRef<HTMLDivElement>(null);
  const resourcesDropdownRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const topbarTriggerRef = useRef<HTMLButtonElement>(null);
  const dockTriggerRef = useRef<HTMLButtonElement>(null);
  const lastFocusedTriggerRef = useRef<HTMLElement | null>(null);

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

  const openTouchDrawer = useCallback((triggerElement?: HTMLElement | null) => {
    lastFocusedTriggerRef.current =
      triggerElement || (document.activeElement as HTMLElement) || dockTriggerRef.current;
    setIsTouchDrawerOpen(true);
  }, []);

  const closeTouchDrawer = useCallback(() => {
    setIsTouchDrawerOpen(false);
    const triggerToRestore = lastFocusedTriggerRef.current;
    if (triggerToRestore && typeof triggerToRestore.focus === 'function') {
      setTimeout(() => {
        triggerToRestore.focus();
      }, 50);
    }
  }, []);

  useEffect(() => {
    setIsTouchDrawerOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (isTouchDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isTouchDrawerOpen]);

  useEffect(() => {
    if (!isTouchDrawerOpen) return;

    const focusTimer = setTimeout(() => {
      if (drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        } else {
          drawerRef.current.focus();
        }
      }
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeTouchDrawer();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isTouchDrawerOpen, closeTouchDrawer]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        ecosystemDropdownRef.current &&
        !ecosystemDropdownRef.current.contains(target) &&
        resourcesDropdownRef.current &&
        !resourcesDropdownRef.current.contains(target)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Jerarquía principal en barra superior (5 enlaces primarios + menú agrupado para mantener claridad visual)
  const primaryNavLinks = [
    { href: '/', label: 'Home', exact: true },
    { href: '/products', label: 'Products', exact: false },
    { href: '/projects', label: 'Projects', exact: false },
    { href: '/downloads', label: 'Downloads', exact: false },
    { href: '/docs', label: 'Documentation', exact: false },
    { href: '/about', label: 'About', exact: false },
  ];

  // Agrupación secundaria accesible desde "Ecosistema / Más" y desde el Drawer móvil
  const secondaryDirectoryLinks = [
    {
      href: '/changelog',
      label: 'Changelog',
      desc: 'Historial cronológico de versiones por producto',
      icon: History,
    },
    {
      href: '/blog',
      label: 'Blog',
      desc: 'Artículos técnicos, identidad y notas de ingeniería',
      icon: FileText,
    },
    {
      href: '/support',
      label: 'Support',
      desc: 'Centro de soporte, resolución y preguntas frecuentes',
      icon: LifeBuoy,
    },
    {
      href: '/contact',
      label: 'Contact',
      desc: 'Comunicación directa con ingeniería de ALVRYX',
      icon: Mail,
    },
    {
      href: '/brand',
      label: 'Brand & Identity',
      desc: 'Dossier oficial de identidad corporativa ALVRYX',
      icon: Sparkles,
    },
  ];

  const allMobileLinks = [
    { code: '01', href: '/', label: 'Home', icon: Home, exact: true },
    { code: '02', href: '/about', label: 'About', icon: Compass, exact: false },
    { code: '03', href: '/products', label: 'Products', icon: Layers, exact: false },
    { code: '04', href: '/projects', label: 'Projects', icon: Cpu, exact: false },
    { code: '05', href: '/downloads', label: 'Downloads', icon: Download, exact: false },
    { code: '06', href: '/docs', label: 'Documentation', icon: BookOpen, exact: false },
    { code: '07', href: '/changelog', label: 'Changelog', icon: History, exact: false },
    { code: '08', href: '/support', label: 'Support', icon: LifeBuoy, exact: false },
    { code: '09', href: '/blog', label: 'Blog', icon: FileText, exact: false },
    { code: '10', href: '/contact', label: 'Contact', icon: Mail, exact: false },
    { code: '11', href: '/brand', label: 'Brand Identity', icon: Sparkles, exact: false },
  ];

  const mobileBottomTabs = [
    { href: '/', label: 'Home', icon: Home, exact: true },
    { href: '/products', label: 'Products', icon: Layers, exact: false },
    { href: '/projects', label: 'Projects', icon: Cpu, exact: false },
    { href: '/downloads', label: 'Downloads', icon: Download, exact: false },
  ];

  const isSecondaryRouteActive = secondaryDirectoryLinks.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  const domainAccentMap: Record<string, string> = {
    zenithpulse: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
    'alvryx-works': 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
    'cold-gas-lab': 'border-sky-500/40 text-sky-400 bg-sky-500/10',
    mcp: 'border-blue-500/40 text-blue-400 bg-blue-500/10',
    pretext: 'border-blue-400/40 text-blue-300 bg-blue-500/10',
  };

  return (
    <>
      <header
        className={cn(
          'alvryx-nav-glass sticky top-3 z-40 w-[calc(100%-24px)] max-w-[1240px] mx-auto rounded-2xl glass-ios-dark transition-all duration-300',
          scrolled
            ? 'border-b border-white/10 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.85)]'
            : 'border-b border-white/5'
        )}
      >
        <div
          className={cn(
            'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-[height] duration-200',
            scrolled ? 'h-14' : 'h-16'
          )}
        >
          {/* Left: Official ALVRYX Lockup + Quick Product Switcher */}
          <div className="flex items-center gap-3 shrink-0" ref={ecosystemDropdownRef}>
            <AlvryxLogo variant="horizontal" size={28} showSubtitle />

            <div className="relative hidden xl:block pl-3 border-l border-white/10">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'ecosystem' ? null : 'ecosystem'))
                }
                aria-expanded={openDropdown === 'ecosystem'}
                aria-haspopup="true"
                aria-label="Desplegar productos y servicios de ALVRYX"
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors border cursor-pointer',
                  openDropdown === 'ecosystem'
                    ? 'bg-surface-elevated text-text-primary border-border-bright'
                    : 'bg-surface/70 text-text-secondary border-border hover:text-text-primary hover:border-border-bright'
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>Soluciones</span>
                <ChevronDown
                  className={cn(
                    'w-3 h-3 transition-transform duration-200',
                    openDropdown === 'ecosystem' && 'rotate-180 text-accent'
                  )}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'ecosystem' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.12 } }}
                    transition={{ type: 'spring', stiffness: 440, damping: 34, mass: 0.8 }}
                    className="absolute left-0 mt-3 w-[500px] rounded-xl border border-white/15 glass-ios-dark shadow-2xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                      <span>SOLUCIONES Y PRODUCTOS ALVRYX</span>
                      <span className="text-blue-400">OFICIAL</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {PRODUCTS_CATALOG.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-start justify-between gap-4 p-3 rounded-lg bg-surface/60 hover:bg-surface-elevated/90 border border-white/5 hover:border-white/15 transition-all"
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

                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-mono">
                      <Link
                        href="/downloads#verifier"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verificador SHA-256 Local</span>
                      </Link>
                      <Link
                        href="/brand"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-accent hover:underline"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Dossier de Identidad N×A →</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Hierarchical Navigation (Primary Links + Resources Menu) */}
          <nav
            aria-label="Navegación Principal Desktop"
            onMouseLeave={() => setHoveredNavHref(null)}
            className="hidden lg:flex items-center p-1 rounded-lg bg-surface/80 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            {primaryNavLinks.map((link) => {
              const isActive = link.exact
                ? pathname === link.href
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
              const isHovered = hoveredNavHref === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  data-cursor="navigation"
                  onMouseEnter={() => setHoveredNavHref(link.href)}
                  onFocus={() => setHoveredNavHref(link.href)}
                  className={cn(
                    'relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 flex items-center whitespace-nowrap z-10',
                    isActive
                      ? 'text-[#08080B] font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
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

                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Grouped Secondary Menu: Changelog, Blog, Support, Contact, Brand */}
            <div className="relative" ref={resourcesDropdownRef}>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'resources' ? null : 'resources'))
                }
                onMouseEnter={() => setHoveredNavHref('__resources')}
                aria-expanded={openDropdown === 'resources'}
                aria-haspopup="true"
                className={cn(
                  'relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 flex items-center gap-1 whitespace-nowrap z-10 cursor-pointer',
                  isSecondaryRouteActive
                    ? 'text-[#08080B] font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {isSecondaryRouteActive && (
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

                {!isSecondaryRouteActive && hoveredNavHref === '__resources' && (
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

                <span>Recursos</span>
                <ChevronDown
                  className={cn(
                    'w-3 h-3 transition-transform duration-200',
                    openDropdown === 'resources' && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.12 } }}
                    transition={{ type: 'spring', stiffness: 440, damping: 34, mass: 0.8 }}
                    className="absolute right-0 mt-3 w-80 rounded-xl border border-white/15 glass-ios-dark shadow-2xl p-3 z-50"
                  >
                    <div className="px-2.5 py-1.5 mb-1 border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                      Publicaciones, Soporte y Contacto
                    </div>
                    <div className="space-y-1">
                      {secondaryDirectoryLinks.map((item) => {
                        const ItemIcon = item.icon;
                        const active =
                          pathname === item.href || pathname.startsWith(`${item.href}/`);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className={cn(
                              'flex items-start gap-3 p-2.5 rounded-lg transition-colors',
                              active
                                ? 'bg-surface-elevated text-text-primary border border-accent/40'
                                : 'hover:bg-surface-elevated/80 text-text-secondary hover:text-text-primary'
                            )}
                          >
                            <ItemIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-semibold text-text-primary">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-text-secondary leading-snug mt-0.5">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Controls: Search (Ctrl+K) + Account/Login + Mobile Drawer Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              aria-label="Abrir paleta de comandos (Ctrl+K)"
              className="group flex items-center gap-2 px-2.5 xl:px-3 py-1.5 rounded-md bg-surface/80 hover:bg-surface-elevated border border-white/10 hover:border-white/20 text-xs text-text-secondary hover:text-text-primary transition-all duration-150 cursor-pointer min-h-[36px]"
            >
              <Search className="w-3.5 h-3.5 text-text-secondary group-hover:text-text-primary transition-colors" />
              <span className="hidden sm:inline font-mono text-[11px]">Buscar</span>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-background border border-border text-text-tertiary">
                Ctrl K
              </kbd>
            </button>

            {user ? (
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium bg-surface-elevated border border-accent/40 text-text-primary hover:border-accent transition-all min-h-[36px]"
              >
                <div className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-[9px]">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
                <span>Account</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-surface-ivory text-[#08080B] hover:bg-accent hover:text-white transition-all min-h-[36px] shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}

            <button
              ref={topbarTriggerRef}
              type="button"
              onClick={() => {
                if (isTouchDrawerOpen) {
                  closeTouchDrawer();
                } else {
                  openTouchDrawer(topbarTriggerRef.current);
                }
              }}
              aria-label={isTouchDrawerOpen ? 'Cerrar panel táctil' : 'Abrir panel táctil'}
              aria-expanded={isTouchDrawerOpen}
              className="lg:hidden p-2.5 rounded-md bg-surface/80 border border-white/10 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isTouchDrawerOpen ? <X className="w-5 h-5 text-accent" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Subtle Scroll Progress Line */}
        <motion.div
          className="h-[1.5px] bg-gradient-to-r from-surface-ivory via-accent to-domain-coldgas origin-left"
          style={{ scaleX: smoothScrollProgress }}
        />
      </header>

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Navegación inferior móvil"
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden glass-ios-dark border-t border-white/10 px-3 pt-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-8px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {mobileBottomTabs.map((tab) => {
            const isActive = tab.exact
              ? pathname === tab.href
              : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            const TabIcon = tab.icon;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-lg transition-colors cursor-pointer',
                  isActive ? 'text-accent' : 'text-text-tertiary hover:text-text-primary'
                )}
              >
                <div className="relative">
                  <TabIcon className={cn('w-4 h-4 transition-transform', isActive && 'scale-110')} />
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'mobile-dock-dot'}
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                    />
                  )}
                </div>
                <span
                  className={cn(
                    'text-[10px] font-mono tracking-tight mt-1 transition-colors',
                    isActive ? 'text-text-primary font-semibold' : 'text-text-tertiary'
                  )}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}

          <button
            ref={dockTriggerRef}
            type="button"
            onClick={() => {
              if (isTouchDrawerOpen) {
                closeTouchDrawer();
              } else {
                openTouchDrawer(dockTriggerRef.current);
              }
            }}
            aria-expanded={isTouchDrawerOpen}
            aria-label={isTouchDrawerOpen ? 'Cerrar panel táctil' : 'Abrir menú completo del ecosistema'}
            className={cn(
              'relative flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-lg transition-colors cursor-pointer',
              isTouchDrawerOpen ? 'text-accent' : 'text-text-tertiary hover:text-text-primary'
            )}
          >
            <div className="relative">
              {isTouchDrawerOpen ? (
                <X className="w-4 h-4 text-accent scale-110" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
              {isTouchDrawerOpen && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : 'mobile-dock-dot'}
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                />
              )}
            </div>
            <span
              className={cn(
                'text-[10px] font-mono tracking-tight mt-1 transition-colors',
                isTouchDrawerOpen ? 'text-accent font-semibold' : 'text-text-tertiary'
              )}
            >
              {isTouchDrawerOpen ? 'Cerrar' : 'Menú'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Touch Drawer with Motion Drag & Focus Trap */}
      <AnimatePresence>
        {isTouchDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeTouchDrawer}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden cursor-pointer"
              aria-hidden="true"
            />

            <motion.aside
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Panel táctil corporativo ALVRYX"
              tabIndex={-1}
              drag={prefersReducedMotion ? false : 'y'}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.65 }}
              onDragEnd={(_event, info) => {
                if (info.offset.y > 100 || info.velocity.y > 300) {
                  closeTouchDrawer();
                }
              }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 34,
                mass: 0.75,
              }}
              className="fixed bottom-0 left-0 right-0 z-50 glass-ios-dark rounded-t-2xl border-t border-white/15 p-5 pb-[max(2rem,env(safe-area-inset-bottom))] max-h-[85vh] overflow-y-auto lg:hidden shadow-[0_-20px_48px_rgba(0,0,0,0.9)] outline-none touch-pan-y"
            >
              <div
                className="w-12 h-1.5 rounded-full bg-white/20 hover:bg-white/40 active:bg-accent mx-auto mb-4 cursor-grab active:cursor-grabbing transition-colors"
                onClick={closeTouchDrawer}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <AlvryxLogo
                    variant="icon"
                    size={28}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-white/5"
                  />
                  <div>
                    <h2 className="font-display text-sm font-bold text-text-primary">
                      ALVRYX Technologies
                    </h2>
                    <p className="font-mono text-[10px] text-text-tertiary">
                      Sovereign Systems &amp; Engineering
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeTouchDrawer}
                  aria-label="Cerrar panel táctil"
                  className="p-2.5 rounded-lg bg-surface/80 border border-white/10 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  closeTouchDrawer();
                  setIsCommandOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-3 mb-4 rounded-xl bg-surface/70 hover:bg-surface-elevated border border-white/10 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-accent" />
                  <span className="font-mono text-xs">Buscar en ALVRYX...</span>
                </div>
                <kbd className="px-2 py-0.5 rounded text-[10px] font-mono bg-background border border-border text-text-tertiary">
                  Ctrl K
                </kbd>
              </button>

              <div className="mb-4">
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={closeTouchDrawer}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-accent/40 bg-accent/10 text-accent min-h-[48px] min-w-[48px] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center font-bold text-xs">
                        {user.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-text-primary">{user.name}</div>
                        <div className="text-[10px] font-mono text-accent">Cuenta Activa ({user.role})</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono">Abrir →</span>
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeTouchDrawer}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-surface-ivory text-[#08080B] min-h-[48px] min-w-[48px] font-semibold text-xs shadow-sm transition-transform active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4" />
                      <span>Login / Account</span>
                    </div>
                    <span className="font-mono text-xs">→</span>
                  </Link>
                )}
              </div>

              <div className="space-y-1">
                <div className="px-1 py-1 font-mono text-[10px] uppercase tracking-wider text-text-tertiary">
                  Secciones del Ecosistema
                </div>

                {allMobileLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = link.exact
                    ? pathname === link.href
                    : pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeTouchDrawer}
                      className={cn(
                        'flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-medium min-h-[44px] min-w-[44px] transition-colors',
                        isActive
                          ? 'bg-surface-ivory text-[#08080B] font-semibold'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/70'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={cn(
                            'w-4 h-4 shrink-0',
                            isActive ? 'text-[#1D4ED8]' : 'text-text-tertiary'
                          )}
                        />
                        <span>{link.label}</span>
                      </div>
                      <span
                        className={cn(
                          'font-mono text-[10px]',
                          isActive ? 'text-[#08080B]/70' : 'text-text-tertiary'
                        )}
                      >
                        {link.code}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono">
                <a
                  href="https://alvryx-works.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline min-h-[44px] min-w-[44px] px-2 py-2"
                >
                  <span>Alvryx Works Cloud</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/downloads#verifier"
                  onClick={closeTouchDrawer}
                  className="text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center px-2 py-2"
                >
                  SHA-256 Verifier →
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onToggle={() => setIsCommandOpen((prev) => !prev)}
      />
    </>
  );
}
