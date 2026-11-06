import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/ecosystemData';

export default function BlogIndexPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="blog-index">
    <div className="section-index">ALVRYX / ENSAYOS Y NOTAS</div>
    <header><h1>Ideas en<br /><em>construcción.</em></h1><p>Notas sobre sistemas, prototipos y decisiones de diseño. Cada artículo identifica el material que pudo comprobarse.</p></header>
    <section className="blog-entries" aria-label="Artículos">{BLOG_POSTS.map((post, index) => <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-entry"><span>{String(index + 1).padStart(2, '0')}</span><div><div className="blog-meta">{post.category} <i>·</i> {post.date} <i>·</i> {post.readingTime}</div><h2>{post.title}</h2><p>{post.summary}</p></div><ArrowUpRight size={17} /></Link>)}</section>
    {BLOG_POSTS.length === 0 && <p className="blog-empty">No hay artículos publicados.</p>}
  </main><Footer /></div>;
}
