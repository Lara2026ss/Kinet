import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';
import { COMPANY_PRINCIPLES, CORPORATE_DIVISIONS } from '@/data/corporateData';

export const metadata: Metadata = {
  title: 'Company',
  description:
    'Qué es ALVRYX, su visión, filosofía tecnológica, identidad oficial y arquitectura corporativa híbrida.',
};

export default function CompanyPage() {
  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="px-6 sm:px-10 lg:px-20 pb-20 border-b border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8] mb-10">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#9BB0C1]">Company</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8 space-y-6">
                <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8FD8E8]">
                  ALVRYX · COMPAÑÍA TECNOLÓGICA
                </div>
                <h1 className="font-display text-[clamp(2.6rem,6.8vw,5.4rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
                  Una matriz tecnológica diseñada para{' '}
                  <span className="text-[#8FD8E8]">evolucionar.</span>
                </h1>
              </div>
              <div className="lg:col-span-4 space-y-4">
                <p className="text-[15px] text-[#B8C7D4] leading-relaxed">
                  ALVRYX reúne infraestructura, experiencias digitales, investigación en inteligencia artificial, productos propios e innovación experimental bajo un sistema unificado.
                </p>
                <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#7F95A8]">
                  ESTRUCTURA HÍBRIDA · DIVISIONES + PRODUCTOS
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Visión & Filosofía */}
        <section className="bg-[#EFECE6] text-[#0A0F14] py-24 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#0055D4]">
                01 · VISIÓN Y FILOSOFÍA
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[1.02]">
                Claridad técnica por encima del ruido.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 text-[15px] text-[#2B3744] leading-relaxed">
              <p>
                ALVRYX nace con una convicción directa: el software, la infraestructura y la investigación deben explicarse con precisión y respaldarse con artefactos reales. No nos presentamos como una tienda de suscripciones ni como una agencia comercial genérica.
              </p>
              <p>
                Nuestra estructura híbrida permite que cada división —desde <strong className="text-[#0A0F14]">Zalvryx Host</strong> hasta <strong className="text-[#0A0F14]">Alvryx DeepCore</strong>— desarrolle su propio enfoque técnico mientras comparte estándares comunes de calidad, accesibilidad, seguridad e identidad visual.
              </p>
            </div>
          </div>
        </section>

        {/* Principios Tecnológicos */}
        <section className="bg-[#0D151D] py-24 px-6 sm:px-10 lg:px-20 border-t border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8] mb-10">
              02 · PRINCIPIOS TECNOLÓGICOS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COMPANY_PRINCIPLES.map((p) => (
                <div
                  key={p.index}
                  className="p-8 rounded-[24px] border border-white/10 bg-[#0A1016] space-y-4"
                >
                  <span className="font-mono text-xs text-[#8FD8E8]">{p.index}</span>
                  <h3 className="font-display text-2xl font-semibold text-white tracking-[-0.03em]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#B8C7D4] leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Identidad y Áreas de Trabajo */}
        <section className="bg-[#0A0F14] py-24 px-6 sm:px-10 lg:px-20 border-t border-white/10">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                03 · IDENTIDAD OFICIAL
              </div>
              <div className="p-8 rounded-[24px] border border-white/10 bg-[#0E161E] flex flex-col items-center justify-center gap-6">
                <img
                  src="/brand/alvryx-official-stacked-darkbg.png"
                  alt="Logotipo oficial ALVRYX"
                  width={220}
                  height={145}
                  className="h-32 w-auto object-contain"
                />
                <Link
                  href="/brand"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#8FD8E8] hover:text-white"
                >
                  <span>Consultar sistema de identidad</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8] mb-2">
                04 · ÁREAS DEL ECOSISTEMA
              </div>
              <div className="border-t border-white/10 divide-y divide-white/10">
                {CORPORATE_DIVISIONS.map((div) => (
                  <Link
                    key={div.id}
                    href={div.href}
                    className="flex items-center justify-between gap-4 py-4 hover:bg-white/[0.025] px-2 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <AlvryxDivisionIcon name={div.icon} size={18} className="text-[#8FD8E8]" />
                      <div>
                        <div className="font-display text-lg font-medium text-white">{div.name}</div>
                        <div className="text-xs text-[#9BB0C1]">{div.role}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#8FD8E8] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
