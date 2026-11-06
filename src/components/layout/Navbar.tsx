'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { CommandPalette } from '@/components/ui/CommandPalette';

const links = [
  { href: '/products', label: 'Productos' },
  { href: '/projects', label: 'Laboratorio' },
  { href: '/docs', label: 'Docs' },
  { href: '/about', label: 'Estudio' },
];

export function Navbar() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
      }
      if (event.key === 'Escape') setIsCommandOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return <>
    <header className="site-nav-wrap">
      <nav className="site-nav" aria-label="Navegación principal">
        <Link href="/" className="nav-brand" aria-label="ALVRYX, inicio"><img src="/brand/alvryx-logo-horizontal.svg" alt="ALVRYX" width="128" height="32" /></Link>
        <div className="nav-links">{links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</div>
        <div className="nav-actions">
          <button className="nav-search" type="button" onClick={() => setIsCommandOpen(true)} aria-label="Buscar o navegar"><Search size={14} /><span>Buscar</span><kbd>⌘K</kbd></button>
          <Link className="nav-account" href="/login">Acceder</Link>
          <Link className="nav-contact" href="/contact">Hablemos <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>
    </header>
    <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} onToggle={() => setIsCommandOpen((open) => !open)} />
  </>;
}
