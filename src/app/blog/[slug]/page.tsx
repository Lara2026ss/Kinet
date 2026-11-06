'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/ecosystemData';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';

export default function BlogPostDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-text-primary">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-24 text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Publicación no encontrada</h1>
          <Link href="/blog">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Volver al Blog
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const blocks = post.content.trim().split('\n\n');

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
        {/* Breadcrumb */}
        <div className="pb-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono">
            <Link href="/" className="text-text-tertiary hover:text-text-primary">
              Home
            </Link>
            <span className="text-text-tertiary">/</span>
            <Link href="/blog" className="text-text-secondary hover:text-text-primary">
              Blog
            </Link>
            <span className="text-text-tertiary">/</span>
            <span className="text-text-primary font-semibold truncate max-w-xs">
              {post.title}
            </span>
          </nav>
          <span className="font-mono text-xs text-text-tertiary">{post.date}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
          {/* Article Content on Editorial Ivory Paper (8 Cols) */}
          <article className="lg:col-span-8 rounded-2xl bg-surface-ivory text-ink-primary border border-border-stone p-6 sm:p-12 space-y-8 shadow-editorial-light">
            <header className="space-y-4 pb-8 border-b border-border-stone">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#1D4ED8] font-bold">
                <span>{post.category.toUpperCase()}</span>
                <span>·</span>
                <span>{post.author}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-ink-tertiary font-normal">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTime}</span>
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-[1.1]">
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                {post.subtitle}
              </p>
            </header>

            <div className="space-y-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
              {blocks.map((block, index) => {
                const trimmed = block.trim();
                if (trimmed.startsWith('## ')) {
                  return (
                    <h2
                      key={index}
                      className="font-display text-xl sm:text-2xl font-bold text-ink-primary pt-4 border-t border-border-stone"
                    >
                      {trimmed.replace('## ', '')}
                    </h2>
                  );
                }

                const lines = trimmed.split('\n');
                if (lines.some((l) => l.trim().startsWith('- ') || /^\d+\.\s/.test(l.trim()))) {
                  return (
                    <ul key={index} className="space-y-2.5 pl-1">
                      {lines.map((line, lIdx) => (
                        <li
                          key={lIdx}
                          className="p-3.5 rounded-lg bg-surface-alabaster border border-border-stone text-sm text-ink-primary"
                        >
                          {line.replace(/^(-|\d+\.)\s+/, '')}
                        </li>
                      ))}
                    </ul>
                  );
                }

                return <p key={index}>{trimmed}</p>;
              })}
            </div>

            <div className="pt-6 border-t border-border-stone flex flex-wrap items-center justify-between gap-4">
              <Link href={post.relatedRoute}>
                <Button variant="dark" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  {post.relatedLabel}
                </Button>
              </Link>
              <Link
                href="/blog"
                className="font-mono text-xs text-ink-secondary hover:text-ink-primary"
              >
                ← Volver a todos los artículos
              </Link>
            </div>
          </article>

          {/* Sidebar: Other Articles (4 Cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-text-primary font-bold border-b border-border pb-3">
                MÁS ARTÍCULOS EN /BLOG
              </div>
              <div className="space-y-3">
                {BLOG_POSTS.map((item) => {
                  const isCurrent = item.slug === post.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className={`block p-3.5 rounded-lg border text-xs transition-colors ${
                        isCurrent
                          ? 'bg-surface-ivory text-ink-primary border-surface-ivory font-semibold'
                          : 'bg-background border-border text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      <div className="font-mono text-[10px] opacity-75 mb-1">
                        {item.category} · {item.date}
                      </div>
                      <div className="font-display font-bold text-sm">{item.title}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
