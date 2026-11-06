'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DOCS_ARTICLES } from '@/data/ecosystemData';

const categories = ['Todas', ...Array.from(new Set(DOCS_ARTICLES.map((doc) => doc.category)))];

export default function DocsIndexPage() {
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const articles = useMemo(() => DOCS_ARTICLES.filter((doc) => {
    const matchesCategory = category === 'Todas' || doc.category === category;
    const text = `${doc.title} ${doc.summary} ${doc.product} ${doc.category}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [category, query]);

  return <div className="site-shell"><Navbar /><main id="main-content" className="docs-index">
    <div className="docs-overline">ALVRYX / CONOCIMIENTO TÉCNICO</div>
    <header className="docs-heading"><div><span className="docs-kicker">ARCHIVO · {String(DOCS_ARTICLES.length).padStart(2, '0')} ARTÍCULOS</span><h1>Documentación<br /><em>para construir.</em></h1><p>Guías y referencias organizadas por producto y tema. Los artículos describen el estado documentado de cada sistema.</p></div>
      <label className="docs-search"><Search size={16} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar en el archivo" aria-label="Buscar documentación" /><kbd>⌕</kbd></label>
    </header>
    <div className="docs-workspace"><aside className="docs-rail"><div className="docs-rail-label">ÍNDICE</div>{categories.map((item) => <button key={item} type="button" className={category === item ? 'is-current' : ''} onClick={() => setCategory(item)}>{item}<span>{item === 'Todas' ? DOCS_ARTICLES.length : DOCS_ARTICLES.filter((doc) => doc.category === item).length}</span></button>)}<div className="docs-rail-note"><span>¿NECESITAS AYUDA?</span><Link href="/support">Visitar soporte ↗</Link></div></aside>
      <section className="docs-results" aria-live="polite"><div className="docs-results-head"><span>{category.toUpperCase()}</span><span>{articles.length} RESULTADOS</span></div>{articles.map((article, index) => <Link className="docs-result" href={`/docs/${article.slug}`} key={article.slug}><span className="docs-result-num">{String(index + 1).padStart(2, '0')}</span><div><div className="docs-result-meta">{article.product} <i>·</i> {article.readingTime} DE LECTURA</div><h2>{article.title}</h2><p>{article.summary}</p></div><ArrowUpRight size={17} /></Link>)}{articles.length === 0 && <p className="docs-empty">No hay artículos que coincidan. Prueba otra búsqueda.</p>}</section>
    </div>
    <div className="docs-index-bottom"><span>ALVRYX / DOCUMENTACIÓN</span><Link href="/products/mcp">Ver documentación de MCP Suite <ArrowUpRight size={14} /></Link></div>
  </main><Footer /></div>;
}
