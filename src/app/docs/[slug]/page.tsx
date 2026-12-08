'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DOCS_ARTICLES } from '@/data/ecosystemData';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  Clock,
  BookOpen,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  Check,
  ChevronRight,
  ListTree,
} from 'lucide-react';

function renderInlineTokens(text: string, isPaperMode: boolean): React.ReactNode[] {
  const normalizedMath = text
    .replace(/\$\\dot\{m\}\$/g, 'ṁ')
    .replace(/\$V_e\$/g, 'Vₑ')
    .replace(/\$P_e\$/g, 'Pₑ')
    .replace(/\$P_0\$/g, 'P₀')
    .replace(/\$A_e\$/g, 'Aₑ')
    .replace(/\$kg\/s\$/g, 'kg/s');

  const parts = normalizedMath.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong
          key={idx}
          className={isPaperMode ? 'text-ink-primary font-semibold' : 'text-text-primary font-semibold'}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={
            isPaperMode
              ? 'px-1.5 py-0.5 rounded bg-surface-stone border border-border-stone font-mono text-xs text-[#1D4ED8]'
              : 'px-1.5 py-0.5 rounded bg-surface-elevated border border-border font-mono text-xs text-domain-coldgas'
          }
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function DocArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const article = DOCS_ARTICLES.find((a) => a.slug === slug);
  const [paperMode, setPaperMode] = useState<boolean>(true);
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-text-primary">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-24 text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Artículo no encontrado</h1>
          <Link href="/docs">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Volver a Documentación
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const blocks = article.content.trim().split('\n\n');
  const sectionHeadings = blocks
    .filter((b) => b.trim().startsWith('## '))
    .map((b, idx) => ({
      id: `sec-${idx + 1}`,
      title: b.trim().replace('## ', ''),
    }));

  const relatedArticles = DOCS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const handleCopyCode = (idx: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIdx(idx);
    setTimeout(() => setCopiedCodeIdx(null), 1800);
  };

  let h2Counter = 0;

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="doc-article-page">
        {/* Top Breadcrumb + Editorial Substrate Switcher */}
        <div className="pb-8 border-b border-border flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs text-text-tertiary">
            <Link href="/" className="hover:text-text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/docs" className="hover:text-text-primary transition-colors">
              Documentation
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-accent">{article.product}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-text-primary font-semibold truncate max-w-[240px]">
              {article.title}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-text-tertiary hidden sm:inline">
              MODO DE LECTURA:
            </span>
            <button
              type="button"
              onClick={() => setPaperMode((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-elevated border border-border hover:border-border-bright font-mono text-xs text-text-primary transition-colors"
            >
              {paperMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Papel Marfil Editorial</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-domain-coldgas" />
                  <span>Obsidiana Nocturno</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="doc-article-grid grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
          {/* Contextual Sidebar Navigation (4 Cols) */}
          <aside className="doc-article-sidebar lg:col-span-4 space-y-6 order-2 lg:order-1">
            {sectionHeadings.length > 0 && (
              <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-accent font-bold uppercase tracking-wider border-b border-border pb-3">
                  <ListTree className="w-3.5 h-3.5" />
                  <span>EN ESTE DOCUMENTO</span>
                </div>
                <ul className="space-y-2">
                  {sectionHeadings.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block text-xs font-mono text-text-secondary hover:text-accent transition-colors py-1"
                      >
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-4">
              <div className="font-mono text-xs text-text-primary font-bold uppercase tracking-wider border-b border-border pb-3">
                MANUALES DEL ECOSISTEMA
              </div>
              <nav aria-label="Artículos de documentación" className="space-y-2">
                {DOCS_ARTICLES.map((doc) => {
                  const isActive = doc.slug === article.slug;
                  return (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className={`block p-3.5 rounded-lg text-xs transition-all border ${
                        isActive
                          ? 'bg-surface-ivory text-ink-primary border-surface-ivory font-semibold shadow-sm'
                          : 'bg-background border-border text-text-secondary hover:text-text-primary hover:border-border-bright'
                      }`}
                    >
                      <div
                        className={`font-mono text-[10px] mb-0.5 ${
                          isActive ? 'text-[#1D4ED8] font-bold' : 'text-text-tertiary'
                        }`}
                      >
                        {doc.product} · {doc.category}
                      </div>
                      <div>{doc.title}</div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-3">
              <div className="font-mono text-xs text-text-primary font-semibold">
                Verificación Criptográfica
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Comprueba sumas SHA-256 directamente en nuestro verificador Web Crypto local.
              </p>
              <Link href="/downloads#verifier" className="block pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full justify-between"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Abrir Verificador SHA-256
                </Button>
              </Link>
            </div>
          </aside>

          {/* Editorial Article Body (8 Cols) */}
          <div className="doc-article-column lg:col-span-8 order-1 lg:order-2 space-y-8">
            <article
              className={`doc-article-reading ${paperMode ? 'paper-mode' : 'night-mode'} space-y-8 rounded-2xl border p-6 sm:p-12 transition-colors duration-300 ${
                paperMode
                  ? 'bg-surface-ivory text-ink-primary border-border-stone shadow-editorial-light'
                  : 'surface-depth-dark text-text-primary border-border'
              }`}
            >
              <header
                className={`space-y-4 pb-8 border-b ${
                  paperMode ? 'border-border-stone' : 'border-border'
                }`}
              >
                <div
                  className={`flex flex-wrap items-center gap-3 font-mono text-xs ${
                    paperMode ? 'text-[#1D4ED8] font-bold' : 'text-domain-coldgas'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{article.product}</span>
                  <span>·</span>
                  <span>{article.category}</span>
                  <span>·</span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      paperMode ? 'text-ink-tertiary' : 'text-text-tertiary'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readingTime} de lectura</span>
                  </span>
                </div>

                <h1
                  className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                    paperMode ? 'text-ink-primary' : 'text-text-primary'
                  }`}
                >
                  {article.title}
                </h1>

                <p
                  className={`text-base leading-relaxed ${
                    paperMode ? 'text-ink-secondary' : 'text-text-secondary'
                  }`}
                >
                  {article.summary}
                </p>
              </header>

              <div
                className={`space-y-6 text-sm sm:text-base leading-relaxed ${
                  paperMode ? 'text-ink-secondary' : 'text-text-secondary'
                }`}
              >
                {blocks.map((block, index) => {
                  const trimmed = block.trim();

                  if (trimmed.startsWith('# ')) {
                    return null;
                  }

                  if (trimmed.startsWith('## ')) {
                    h2Counter += 1;
                    const secId = `sec-${h2Counter}`;
                    return (
                      <h2
                        id={secId}
                        key={index}
                        className={`font-display text-xl sm:text-2xl font-bold pt-4 border-t scroll-mt-24 ${
                          paperMode
                            ? 'text-ink-primary border-border-stone'
                            : 'text-text-primary border-border'
                        }`}
                      >
                        {trimmed.replace('## ', '')}
                      </h2>
                    );
                  }

                  if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
                    const rawFormula = trimmed.slice(2, -2).trim();
                    const formattedFormula = rawFormula
                      .replace(/\\dot\{m\}/g, 'ṁ')
                      .replace(/V_e/g, 'Vₑ')
                      .replace(/P_e/g, 'Pₑ')
                      .replace(/P_0/g, 'P₀')
                      .replace(/A_e/g, 'Aₑ');

                    return (
                      <div
                        key={index}
                        className={`my-6 p-6 rounded-xl border-l-4 border-[#1D4ED8] border flex flex-col items-center justify-center text-center ${
                          paperMode
                            ? 'bg-surface-alabaster border-border-stone text-ink-primary'
                            : 'bg-background border-border text-text-primary'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-widest opacity-70 mb-2">
                          RELACIÓN DE EMPUJE ISENTRÓPICO EN VACÍO
                        </span>
                        <div className="font-mono text-lg sm:text-2xl font-bold tracking-wider">
                          {formattedFormula}
                        </div>
                      </div>
                    );
                  }

                  if (trimmed.startsWith('```') && trimmed.endsWith('```')) {
                    const lines = trimmed.split('\n');
                    const lang = lines[0].replace('```', '').trim() || 'TERMINAL / SCHEMATIC';
                    const codeContent = lines.slice(1, -1).join('\n');
                    return (
                      <div
                        key={index}
                        className="my-4 rounded-xl bg-[#07090E] text-[#F4F1EA] border border-[#1D222D] overflow-hidden"
                      >
                        <div className="px-4 py-2.5 border-b border-[#1D222D] flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-domain-coldgas">
                          <span>{lang}</span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(index, codeContent)}
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-elevated border border-border text-text-secondary hover:text-text-primary"
                          >
                            {copiedCodeIdx === index ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 font-mono text-xs sm:text-sm text-[#F4F1EA] overflow-x-auto leading-relaxed">
                          <code>{codeContent}</code>
                        </pre>
                      </div>
                    );
                  }

                  const lines = trimmed.split('\n');
                  const isListItem = (l: string) =>
                    l.trim().startsWith('- ') || /^\d+\.\s/.test(l.trim());
                  if (lines.some(isListItem)) {
                    const introLines = lines.filter((l) => !isListItem(l));
                    const listLines = lines.filter(isListItem);
                    return (
                      <div key={index} className="space-y-3">
                        {introLines.map((intro, iIdx) => (
                          <p key={iIdx}>{renderInlineTokens(intro.trim(), paperMode)}</p>
                        ))}
                        <ul className="space-y-2.5 pl-1">
                          {listLines.map((line, lIdx) => {
                            const cleanLine = line.trim().replace(/^(-|\d+\.)\s+/, '');
                            return (
                              <li
                                key={lIdx}
                                className={`flex items-start gap-3 p-3.5 rounded-lg border text-sm ${
                                  paperMode
                                    ? 'bg-surface-alabaster border-border-stone'
                                    : 'bg-background border-border'
                                }`}
                              >
                                <span
                                  className={`font-mono text-xs font-bold mt-0.5 ${
                                    paperMode ? 'text-[#1D4ED8]' : 'text-domain-coldgas'
                                  }`}
                                >
                                  {line.trim().startsWith('-') ? '▪' : `0${lIdx + 1}`}
                                </span>
                                <div>{renderInlineTokens(cleanLine, paperMode)}</div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  }

                  return <p key={index}>{renderInlineTokens(trimmed, paperMode)}</p>;
                })}
              </div>
            </article>

            {/* Related Articles */}
            <div className="p-6 sm:p-8 rounded-2xl surface-depth-dark border border-border space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-accent font-bold">
                ARTÍCULOS RELACIONADOS DEL ECOSISTEMA
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/docs/${rel.slug}`}
                    className="p-4 rounded-xl bg-background border border-border hover:border-accent/50 transition-all group space-y-2"
                  >
                    <div className="font-mono text-[10px] text-text-tertiary uppercase">
                      {rel.product} · {rel.readingTime}
                    </div>
                    <div className="font-display text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                      {rel.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
