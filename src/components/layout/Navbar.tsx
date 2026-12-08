'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Search, User, X, ArrowUpRight } from 'lucide-react';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { useAuth } from '@/components/auth/AuthContext';
import { CORPORATE_DIVISIONS } from '@/data/corporateData';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';

const PRIMARY_LINKS = [
  { href: '/company', label: 'Company' },
  { href: '/products', label: 'Products' },
  { href: '/research', label: 'Research' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

const AVATAR_STORAGE_KEY = 'alvryx_local_avatar_preview_v1';

export function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const megaContainerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const readAvatar = () => {
      try {
        setAvatarUrl(localStorage.getItem(AVATAR_STORAGE_KEY));
      } catch {
        setAvatarUrl(null);
      }
    };
    readAvatar();
    window.addEventListener('alvryx-avatar-updated', readAvatar);
    window.addEventListener('storage', readAvatar);
    return () => {
      window.removeEventListener('alvryx-avatar-updated', readAvatar);
      window.removeEventListener('storage', readAvatar);
    };
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (drawerOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
      }
      if (event.key === 'Escape') {
        setIsCommandOpen(false);
        setMegaOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (megaContainerRef.current && !megaContainerRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isEcosystemActive = ['/ecosystem', '/infrastructure', '/web', '/innovation'].some((r) =>
    pathname?.startsWith(r)
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-6 lg:px-10 pt-[max(12px,env(safe-area-inset-top))] pointer-events-none">
        <nav
          aria-label="Navegación principal"
          className="alv-glass-nav pointer-events-auto relative mx-auto flex items-center justify-between gap-3 w-full max-w-[1360px] min-h-[58px] px-4 sm:px-5 rounded-full border border-[#EAECEF] bg-white/85 backdrop-blur-xl shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_2px_rgba(15,23,42,0.03)]"
        >
          {/* Official Light-Mode Logo */}
          <Link
            href="/"
            aria-label="ALVRYX, inicio"
            aria-current={pathname === '/' ? 'page' : undefined}
            className="inline-flex items-center min-h-[44px] pr-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0070F3] rounded-full"
          >
            <img
              src="/brand/alvryx-official-horizontal.png"
              alt="ALVRYX"
              width={132}
              height={30}
              className="h-[25px] sm:h-[27px] w-auto object-contain select-none"
              draggable={false}
            />
          </Link>

          {/* Desktop Corporate Links */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              aria-current={pathname === '/' ? 'page' : undefined}
              className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                pathname === '/'
                  ? 'text-[#18181B] bg-[#F3F4F6]'
                  : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F8FA]'
              }`}
            >
              Home
            </Link>

            <Link
              href="/company"
              aria-current={pathname === '/company' ? 'page' : undefined}
              className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                pathname === '/company'
                  ? 'text-[#18181B] bg-[#F3F4F6]'
                  : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F8FA]'
              }`}
            >
              Company
            </Link>

            {/* Ecosystem Mega-Menu Trigger */}
            <div ref={megaContainerRef} className="relative">
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="ecosystem-mega-menu"
                onClick={() => setMegaOpen((o) => !o)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  megaOpen || isEcosystemActive
                    ? 'text-[#18181B] bg-[#F3F4F6]'
                    : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F8FA]'
                }`}
              >
                <span>Ecosystem</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${megaOpen ? 'rotate-180 text-[#0070F3]' : 'text-[#71717A]'}`}
                />
              </button>

              {megaOpen && (
                <div
                  id="ecosystem-mega-menu"
                  className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)] w-[650px] p-2 rounded-[24px] border border-[#EAECEF] bg-white shadow-[0_20px_56px_rgba(15,23,42,0.09),0_2px_6px_rgba(15,23,42,0.04)]"
                >
                  <div className="p-4 rounded-[18px] bg-[#FAFAFB] border border-[#F1F3F5]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EAECEF]">
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
                        ALVRYX · ARQUITECTURA CORPORATIVA
                      </span>
                      <Link
                        href="/ecosystem"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0070F3] hover:text-[#0055D4] transition-colors"
                      >
                        Ver mapa completo <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {CORPORATE_DIVISIONS.map((div) => (
                        <Link
                          key={div.id}
                          href={div.href}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-start gap-3 p-3 rounded-2xl border border-transparent hover:border-[#EAECEF] hover:bg-white transition-all"
                        >
                          <span className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-[#EAECEF] text-[#18181B] group-hover:border-[#0070F3]/40 group-hover:text-[#0070F3] transition-colors">
                            <AlvryxDivisionIcon name={div.icon} size={18} />
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2 text-[13px] font-semibold text-[#18181B]">
                              {div.name}
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#52525B]">
                                {div.status}
                              </span>
                            </span>
                            <span className="block mt-0.5 text-[11px] text-[#71717A] line-clamp-1">
                              {div.role}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {PRIMARY_LINKS.slice(1).map((link) => {
              const active = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                    active
                      ? 'text-[#18181B] bg-[#F3F4F6]'
                      : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F8FA]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions: Search + Account/Sign In + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              aria-label="Buscar en ALVRYX (Ctrl+K)"
              className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] lg:min-h-[38px] lg:px-3 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
            >
              <Search size={15} aria-hidden="true" />
              <span className="hidden xl:inline text-xs">Buscar</span>
              <kbd className="hidden xl:inline px-1.5 py-0.5 text-[10px] font-mono rounded bg-white border border-[#E5E7EB] text-[#71717A]">
                ⌘K
              </kbd>
            </button>

            <Link
              href={user ? '/account' : '/login'}
              aria-current={pathname === '/account' || pathname === '/login' ? 'page' : undefined}
              className="hidden sm:inline-flex items-center gap-2 min-h-[38px] pl-2.5 pr-3.5 rounded-full bg-[#18181B] text-xs font-medium text-white hover:bg-[#0070F3] transition-colors"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] rounded-full object-cover border border-white/25"
                />
              ) : (
                <span className="w-[22px] h-[22px] rounded-full bg-white/15 flex items-center justify-center">
                  <User size={12} aria-hidden="true" />
                </span>
              )}
              <span>{user ? (user.name?.split(' ')[0] || 'Cuenta') : 'Sign in'}</span>
            </Link>

            <button
              type="button"
              aria-label="Abrir menú de navegación"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[#18181B] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
            >
              <Menu size={19} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Native <dialog> Navigation Drawer — Clean White */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Menú de navegación móvil ALVRYX"
        onCancel={(e) => {
          e.preventDefault();
          setDrawerOpen(false);
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current) setDrawerOpen(false);
        }}
        className="fixed inset-0 m-0 p-0 w-full h-[100dvh] max-w-none max-h-none bg-transparent backdrop:bg-black/25 backdrop:backdrop-blur-sm open:flex justify-end"
      >
        <div className="w-full max-w-[360px] h-[100dvh] bg-white border-l border-[#EAECEF] text-[#18181B] flex flex-col pt-[max(20px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] px-5 overflow-y-auto overscroll-contain shadow-[-12px_0_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between pb-4 border-b border-[#EAECEF]">
            <img
              src="/brand/alvryx-official-horizontal.png"
              alt="ALVRYX"
              width={118}
              height={26}
              className="h-[24px] w-auto object-contain"
            />
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[#18181B] hover:bg-[#F3F4F6] cursor-pointer"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="py-5 space-y-1">
            <p className="px-3 pb-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
              Navegación Principal
            </p>
            {[
              { href: '/', label: 'Home' },
              { href: '/company', label: 'Company' },
              { href: '/ecosystem', label: 'Ecosystem' },
              { href: '/products', label: 'Products' },
              { href: '/research', label: 'Research & DeepCore' },
              { href: '/resources', label: 'Resources' },
              { href: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[46px] px-3.5 rounded-2xl text-[15px] font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-[#0070F3]/10 text-[#0070F3]'
                    : 'text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#18181B]'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} className="text-[#9CA3AF]" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="py-4 border-t border-[#EAECEF] space-y-1.5">
            <p className="px-3 pb-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
              Divisiones
            </p>
            {CORPORATE_DIVISIONS.slice(0, 4).map((div) => (
              <Link
                key={div.id}
                href={div.href}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 min-h-[48px] px-3 rounded-2xl hover:bg-[#F4F4F5] transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FAFAFB] border border-[#EAECEF] flex items-center justify-center text-[#18181B]">
                  <AlvryxDivisionIcon name={div.icon} size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-[#18181B]">{div.name}</span>
                  <span className="block text-[11px] text-[#71717A] truncate">{div.shortName}</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-[#EAECEF] grid grid-cols-2 gap-2.5">
            <Link
              href={user ? '/account' : '/login'}
              onClick={() => setDrawerOpen(false)}
              className="flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#18181B] text-white text-sm font-semibold"
            >
              <User size={15} aria-hidden="true" />
              <span>{user ? 'Perfil' : 'Sign in'}</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setIsCommandOpen(true);
              }}
              className="flex items-center justify-center gap-2 min-h-[46px] rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[#18181B] text-sm font-medium cursor-pointer"
            >
              <Search size={15} aria-hidden="true" />
              <span>Buscar</span>
            </button>
          </div>
        </div>
      </dialog>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onToggle={() => setIsCommandOpen((open) => !open)}
      />
    </>
  );
}
