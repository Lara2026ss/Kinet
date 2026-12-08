import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PROJECTS_CATALOG } from '@/data/ecosystemData';

const statusLabels: Record<string, string> = { Active: 'Activo', Experimental: 'Experimental', Research: 'Investigación', Unverified: 'No verificado' };

export default function ProjectsPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="lab-index">
    <div className="lab-index-overline">ALVRYX / CUADERNO DE LABORATORIO <span>ENTRADAS {String(PROJECTS_CATALOG.length).padStart(2, '0')}</span></div>
    <header className="lab-index-heading"><div><div className="section-index">OBSERVACIÓN · PROTOTIPO · ITERACIÓN</div><h1>Preguntas<br /><em>en movimiento.</em></h1></div><p>Un registro de proyectos y experimentos que figuran en el repositorio. Consulta cada ficha para ver la descripción asociada y su estado actual.</p></header>
    <div className="lab-index-note"><span>LECTURA DEL ÍNDICE</span><p>Las etiquetas reflejan el catálogo del sitio; no son certificación de publicación ni validación externa de resultados.</p></div>
    <section className="lab-entries">{PROJECTS_CATALOG.map((project, index) => <article key={project.id} className="lab-entry"><span className="lab-entry-num">{String(index + 1).padStart(2, '0')}</span><div><div className="lab-entry-meta">{project.category} <i>·</i> {statusLabels[project.status] ?? project.status}</div><h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2><p>{project.summary}</p></div><Link href={`/projects/${project.slug}`} className="lab-entry-link" aria-label={`Abrir proyecto ${project.title}`}><ArrowUpRight size={18} /></Link></article>)}</section>
    <div className="lab-index-bottom"><span>INICIO DEL ARCHIVO</span><Link href="/contact">Proponer una colaboración ↗</Link></div>
  </main><Footer /></div>;
}
