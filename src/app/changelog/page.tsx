import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CHANGELOG_FEED } from '@/data/ecosystemData';

export default function ChangelogPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="changelog-page">
    <div className="section-index">ALVRYX / REGISTRO DE CAMBIOS</div>
    <header><h1>Lo que cambia<br /><em>queda escrito.</em></h1><p>Notas de versión ligadas a una publicación verificable del producto.</p></header>
    <div className="changelog-status"><span>{CHANGELOG_FEED.length.toString().padStart(2, '0')} VERSIONES DOCUMENTADAS</span><p>No hay lanzamientos con notas y artefactos verificados en este registro. Las fichas del catálogo no sustituyen una nota de versión.</p></div>
    <div className="changelog-sources"><span>EXPLORAR EL ESTADO ACTUAL</span><Link href="/products">Catálogo de productos <ArrowUpRight size={14} /></Link><Link href="/downloads">Archivo disponible <ArrowUpRight size={14} /></Link><Link href="/docs">Documentación <ArrowUpRight size={14} /></Link></div>
  </main><Footer /></div>;
}
