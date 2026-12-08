'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/ecosystemData';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';

export default function BlogPostDetailPage() {
  const params = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === params?.slug);
  if (!post) return <div className="site-shell"><Navbar /><main className="article-page"><h1>Artículo no encontrado.</h1><Link href="/blog" className="text-link"><ArrowLeft size={15} /> Volver al blog</Link></main><Footer /></div>;

  const blocks = post.content.trim().split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return <div className="site-shell"><Navbar /><main id="main-content" className="article-page">
    <nav className="product-breadcrumb" aria-label="Migas de pan"><Link href="/">Inicio</Link><span>/</span><Link href="/blog">Notas</Link><span>/</span><span aria-current="page">{post.category}</span></nav>
    <header className="article-heading"><span className="section-index">{post.category.toUpperCase()} <i>·</i> {post.date} <i>·</i> <Clock size={12} /> {post.readingTime}</span><h1>{post.title}</h1><p>{post.subtitle}</p></header>
    <article className="article-body">{blocks.map((block, index) => {
      if (block.startsWith('## ')) return <h2 key={index}>{block.slice(3)}</h2>;
      const rows = block.split('\n');
      if (rows.every((row) => /^\s*(-|\d+\.)\s/.test(row))) return <ul key={index}>{rows.map((row, rowIndex) => <li key={rowIndex}>{row.replace(/^\s*(-|\d+\.)\s+/, '').replace(/\*\*/g, '').replace(/`/g, '')}</li>)}</ul>;
      return <p key={index}>{block.replace(/\*\*/g, '').replace(/`/g, '')}</p>;
    })}</article>
    <footer className="article-footer"><Link href="/blog" className="text-link"><ArrowLeft size={15} /> Todas las notas</Link><Link href={post.relatedRoute} className="text-link">{post.relatedLabel} <ArrowUpRight size={15} /></Link></footer>
  </main><Footer /></div>;
}
