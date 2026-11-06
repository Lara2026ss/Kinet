'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/ecosystemData';
import { SpotlightCard } from '@/components/interaction/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Clock, FileText } from 'lucide-react';

export default function BlogIndexPage() {
  const leadPost = BLOG_POSTS[0];
  const restPosts = BLOG_POSTS.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border space-y-12">
          {/* Header */}
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>BLOG · PUBLICACIONES TÉCNICAS DE ALVRYX</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Artículos de Ingeniería, Identidad y Arquitectura
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Espacio editorial donde <strong className="text-text-primary">ALVRYX</strong> documenta las decisiones técnicas, sistemas geométricos y modelos matemáticos que sustentan su catálogo de software e infraestructura.
            </p>
          </div>

          {/* Lead Article (Editorial Split Composition) */}
          {leadPost && (
            <SpotlightCard
              as="article"
              className="rounded-2xl border border-accent/40 bg-[#0B0E14] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/30 font-semibold">
                    ARTÍCULO PRINCIPAL · {leadPost.category.toUpperCase()}
                  </span>
                  <span className="text-text-tertiary">{leadPost.date}</span>
                  <span className="text-text-tertiary">·</span>
                  <span className="inline-flex items-center gap-1 text-text-secondary">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{leadPost.readingTime}</span>
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-4xl font-bold text-text-primary tracking-tight leading-[1.1]">
                  <Link href={`/blog/${leadPost.slug}`} className="hover:underline">
                    {leadPost.title}
                  </Link>
                </h2>

                <p className="text-base text-text-secondary leading-relaxed">
                  {leadPost.subtitle}
                </p>

                <p className="text-sm text-text-tertiary leading-relaxed">
                  {leadPost.summary}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-6 p-6 rounded-xl bg-background border border-border">
                <div className="space-y-2 font-mono text-xs">
                  <div className="text-text-tertiary uppercase">AUTORÍA</div>
                  <div className="text-text-primary font-bold">{leadPost.author}</div>
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                  <Link href={`/blog/${leadPost.slug}`} className="w-full block">
                    <Button
                      variant="primary"
                      className="w-full justify-between"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Leer Artículo Completo
                    </Button>
                  </Link>
                  <Link
                    href={leadPost.relatedRoute}
                    className="inline-flex items-center justify-between w-full font-mono text-xs text-text-secondary hover:text-accent transition-colors pt-1"
                  >
                    <span>{leadPost.relatedLabel}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          )}

          {/* Secondary Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {restPosts.map((post) => (
              <SpotlightCard
                key={post.slug}
                as="article"
                className="rounded-xl border border-border surface-depth-dark p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-domain-coldgas font-semibold uppercase">
                      {post.category}
                    </span>
                    <span className="text-text-tertiary">{post.date}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-text-primary leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-border flex items-center justify-between font-mono text-xs">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-text-primary font-semibold hover:text-accent transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-accent" />
                    <span>Leer Artículo ({post.readingTime})</span>
                  </Link>
                  <Link
                    href={post.relatedRoute}
                    className="text-text-tertiary hover:text-text-primary"
                  >
                    Ver Recurso →
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
