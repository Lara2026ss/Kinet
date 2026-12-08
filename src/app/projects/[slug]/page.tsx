'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PROJECTS_CATALOG } from '@/data/ecosystemData';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const statusLabels: Record<string, string> = { Active: 'Activo', Experimental: 'Experimental', Research: 'Investigación', Unverified: 'No verificado' };

export default function ProjectDetailPage() {
  const params = useParams();
  const project = PROJECTS_CATALOG.find((item) => item.slug === params?.slug);
  return <div className="site-shell"><Navbar /><main id="main-content" className="project-detail-page">
    {!project ? <section><span className="section-index">ALVRYX / LABORATORIO</span><h1>Registro<br /><em>no encontrado.</em></h1><Link className="text-link" href="/projects"><ArrowLeft size={15} /> Volver al laboratorio</Link></section> : <>
      <nav className="product-breadcrumb" aria-label="Migas de pan"><Link href="/">Inicio</Link><span>/</span><Link href="/projects">Laboratorio</Link><span>/</span><span aria-current="page">{project.title}</span></nav>
      <header className="project-detail-heading"><span className="section-index">{project.category.toUpperCase()} <i>·</i> {statusLabels[project.status] ?? project.status}</span><h1>{project.title}</h1><p>{project.summary}</p><p>{project.details}</p>{project.relatedProductSlug && <Link className="product-secondary-action" href={`/products/${project.relatedProductSlug}`}>Abrir ficha relacionada <ArrowUpRight size={15} /></Link>}</header>
      <section className="project-detail-columns"><div><span className="section-index">PREGUNTA</span><p>{project.problemStatement}</p><h2>Método de trabajo</h2><ul>{project.methodology.map((item) => <li key={item}>{item}</li>)}</ul></div><div><span className="section-index">OBSERVACIONES</span><ul>{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul><h2>Herramientas</h2>{project.techStack.length ? <div className="product-tags">{project.techStack.map((item) => <span key={item}>{item}</span>)}</div> : <p>No se confirmó una implementación disponible.</p>}</div></section>
      {project.sandboxId === 'pretext' && <section className="product-pretext"><span className="section-index">INTERACCIÓN INCLUIDA</span><h2>Texto alrededor<br /><em>de una forma.</em></h2><p>Demostración del componente incluido. Sus métricas de rendimiento no se han medido.</p><PretextEditorialEngine /></section>}
      <footer className="product-detail-footer"><Link className="text-link" href="/projects"><ArrowLeft size={15} /> Índice del laboratorio</Link><Link className="text-link" href="/contact">Compartir una corrección <ArrowUpRight size={15} /></Link></footer>
    </>}
  </main><Footer /></div>;
}
