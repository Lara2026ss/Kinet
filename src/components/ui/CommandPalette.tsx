'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Layers,
  Cpu,
  Download,
  BookOpen,
  History,
  LifeBuoy,
  User,
  ShieldCheck,
  Compass,
  FileCode2,
} from 'lucide-react';
import {
  PRODUCTS_CATALOG,
  PROJECTS_CATALOG,
  DOCS_ARTICLES,
  BLOG_POSTS,
} from '@/data/ecosystemData';
import { cn } from '@/lib/utils/cn';

export interface CommandItem {
  id: string;
  category: 'Navegación' | 'Productos' | 'Proyectos' | 'Documentación' | 'Acciones';
  title: string;
  subtitle?: string;
  shortcut?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
}

export function CommandPalette({ isOpen, onClose, onToggle }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commandItems: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        category: 'Navegación',
        title: 'Inicio — Plataforma Corporativa ALVRYX',
        subtitle: 'Apertura de marca, productos seleccionados y topología del ecosistema',
        shortcut: 'G H',
        icon: <Compass className="w-4 h-4 text-accent" />,
        onSelect: () => router.push('/'),
      },
      {
        id: 'nav-products',
        category: 'Navegación',
        title: 'Productos & Dossiers de Software',
        subtitle: 'Catálogo de sistemas nativos, nube y simuladores físicos',
        shortcut: '01',
        icon: <Layers className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/products'),
      },
      {
        id: 'nav-projects',
        category: 'Navegación',
        title: 'Proyectos & Laboratorio de Ingeniería',
        subtitle: 'Experimentos interactivos, físicas de puntero y especificaciones',
        shortcut: '02',
        icon: <Cpu className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/projects'),
      },
      {
        id: 'nav-downloads',
        category: 'Navegación',
        title: 'Centro de Descargas & Verificador SHA-256',
        subtitle: 'Artefactos verificados, sumas FIPS 180-4 y validador local Web Crypto',
        shortcut: '03',
        icon: <Download className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/downloads'),
      },
      {
        id: 'nav-docs',
        category: 'Navegación',
        title: 'Documentación Técnica Editorial',
        subtitle: 'Manuales de arquitectura, verificación criptográfica y ecuaciones',
        shortcut: '04',
        icon: <BookOpen className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/docs'),
      },
      {
        id: 'nav-changelog',
        category: 'Navegación',
        title: 'Changelog & Historial de Versiones',
        subtitle: 'Cronología técnica de publicaciones y auditorías de seguridad',
        shortcut: '05',
        icon: <History className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/changelog'),
      },
      {
        id: 'nav-about',
        category: 'Navegación',
        title: 'Acerca de Alvryx',
        subtitle: 'Perfil de ingeniería del autor, principios y arquitectura del ecosistema',
        shortcut: '06',
        icon: <User className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/about'),
      },
      {
        id: 'nav-support',
        category: 'Navegación',
        title: 'Soporte Técnico & Reportes',
        subtitle: 'Apertura de tickets validada y preguntas frecuentes',
        shortcut: '08',
        icon: <LifeBuoy className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/support'),
      },
      {
        id: 'nav-blog',
        category: 'Navegación',
        title: 'Blog Editorial ALVRYX',
        subtitle: 'Artículos técnicos, identidad y notas de ingeniería de ALVRYX',
        shortcut: '09',
        icon: <BookOpen className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/blog'),
      },
      {
        id: 'nav-contact',
        category: 'Navegación',
        title: 'Contacto de Ingeniería',
        subtitle: 'Canal directo con ALVRYX para arquitectura y soporte',
        shortcut: '10',
        icon: <User className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push('/contact'),
      },
      {
        id: 'nav-brand',
        category: 'Navegación',
        title: 'Dossier de Marca — Apertura Estenopeica Evolucionada',
        subtitle: 'Especificación geométrica oficial N×A, colores y variantes ópticas',
        shortcut: 'BRAND',
        icon: <Compass className="w-4 h-4 text-accent" />,
        onSelect: () => router.push('/brand'),
      },
    ];

    const productItems: CommandItem[] = PRODUCTS_CATALOG.map((p) => ({
      id: `prod-${p.slug}`,
      category: 'Productos',
      title: `${p.title} (${p.version})`,
      subtitle: p.tagline,
      shortcut: p.status,
      icon: p.externalUrl ? (
        <ExternalLink className="w-4 h-4 text-emerald-400" />
      ) : (
        <Layers className="w-4 h-4 text-accent" />
      ),
      onSelect: () => router.push(`/products/${p.slug}`),
    }));

    const projectItems: CommandItem[] = PROJECTS_CATALOG.map((prj) => ({
      id: `proj-${prj.slug}`,
      category: 'Proyectos',
      title: prj.title,
      subtitle: prj.summary,
      shortcut: prj.status,
      icon: <Cpu className="w-4 h-4 text-amber-400" />,
      onSelect: () => router.push(`/projects/${prj.slug}`),
    }));

    const docItems: CommandItem[] = [
      ...DOCS_ARTICLES.map((doc) => ({
        id: `doc-${doc.slug}`,
        category: 'Documentación' as const,
        title: doc.title,
        subtitle: `${doc.category} · ${doc.summary}`,
        shortcut: doc.readingTime,
        icon: <FileCode2 className="w-4 h-4 text-text-secondary" />,
        onSelect: () => router.push(`/docs/${doc.slug}`),
      })),
      ...BLOG_POSTS.map((post) => ({
        id: `blog-${post.slug}`,
        category: 'Documentación' as const,
        title: post.title,
        subtitle: `Blog · ${post.category}`,
        shortcut: post.readingTime,
        icon: <BookOpen className="w-4 h-4 text-accent" />,
        onSelect: () => router.push(`/blog/${post.slug}`),
      })),
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-verify-sha',
        category: 'Acciones',
        title: 'Ejecutar Verificador Criptográfico SHA-256',
        subtitle: 'Compara hashes o arrastra un archivo binario local para calcular su SHA-256',
        shortcut: 'FIPS 180-4',
        icon: <ShieldCheck className="w-4 h-4 text-accent" />,
        onSelect: () => router.push('/downloads#verifier'),
      },
      {
        id: 'act-download-cold-gas',
        category: 'Acciones',
        title: 'Descargar Cold-Gas Lab 3D (ZIP Verificado)',
        subtitle: 'ZIP del repositorio · Three.js · empuje hipotético',
        shortcut: 'DIRECT',
        icon: <Download className="w-4 h-4 text-emerald-400" />,
        onSelect: () => {
          window.location.href = '/api/download/cold-gas-lab';
        },
      },
    ];

    return [...navItems, ...productItems, ...projectItems, ...docItems, ...actionItems];
  }, [router]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return commandItems;
    const lower = query.toLowerCase();
    return commandItems.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.subtitle?.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower)
    );
  }, [commandItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onToggle) {
          onToggle();
        } else if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose, onToggle]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (selectedIndex + 1) % Math.max(1, filteredItems.length);
      setSelectedIndex(next);
      const el = listRef.current?.querySelector(`[data-cmd-index="${next}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (selectedIndex - 1 + filteredItems.length) % Math.max(1, filteredItems.length);
      setSelectedIndex(prev);
      const el = listRef.current?.querySelector(`[data-cmd-index="${prev}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].onSelect();
        onClose();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-[#08090B]/85 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Paleta de Comandos ALVRYX"
            className="relative w-full max-w-2xl bg-surface border border-border rounded-sm shadow-2xl overflow-hidden z-10 flex flex-col max-h-[74vh]"
            onKeyDown={handleKeyDown}
          >
            {/* Top Architectural Accent Rule */}
            <div className="h-[2px] w-full bg-gradient-to-r from-accent via-accent/40 to-transparent" />

            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-border gap-3">
              <Search className="w-4 h-4 text-accent shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar productos (ZenithPulse, Cold-Gas), artículos, hashes o rutas..."
                className="w-full bg-transparent text-text-primary text-sm placeholder:text-text-tertiary focus:outline-none"
              />
              <span className="text-[10px] font-mono text-text-tertiary bg-surface-elevated border border-border px-1.5 py-0.5 rounded-sm">
                ESC
              </span>
            </div>

            {/* Results List */}
            <div ref={listRef} className="overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-sm text-text-secondary font-mono">
                  0 coincidencias encontradas para &ldquo;{query}&rdquo;
                </div>
              ) : (
                <div className="space-y-0.5">
                  {filteredItems.map((item, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-cmd-index={index}
                        onClick={() => {
                          item.onSelect();
                          onClose();
                        }}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-2.5 rounded-sm text-left text-sm transition-colors duration-100 cursor-pointer',
                          isSelected
                            ? 'bg-surface-elevated text-text-primary border-l-2 border-accent'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/40 border-l-2 border-transparent'
                        )}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="p-1.5 rounded-sm bg-background border border-border shrink-0">
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-text-primary truncate">{item.title}</span>
                              <span className="text-[10px] font-mono text-accent/90 uppercase tracking-wider">
                                {item.category}
                              </span>
                            </div>
                            {item.subtitle && (
                              <p className="text-xs text-text-secondary truncate mt-0.5">{item.subtitle}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 ml-3">
                          {item.shortcut && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-sm bg-background border border-border text-text-tertiary">
                              {item.shortcut}
                            </span>
                          )}
                          <ArrowRight
                            className={cn(
                              'w-3.5 h-3.5 transition-transform duration-100',
                              isSelected ? 'text-accent translate-x-0.5' : 'text-text-tertiary/40'
                            )}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer with key hints */}
            <div className="px-4 py-2.5 bg-background border-t border-border flex items-center justify-between text-[11px] text-text-tertiary font-mono">
              <div className="flex items-center gap-4">
                <span>↑↓ NAVEGAR</span>
                <span>↵ EJECUTAR</span>
                <span>ESC CERRAR</span>
              </div>
              <span className="text-accent">ALVRYX INDEX · {commandItems.length} ENTRADAS</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
