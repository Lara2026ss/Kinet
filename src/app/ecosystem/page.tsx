import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';
import { CORPORATE_DIVISIONS } from '@/data/corporateData';

export const metadata: Metadata = {
  title: 'Ecosystem',
  description:
    'Mapa corporativo del ecosistema ALVRYX: Zalvryx Host, Alvryx Co. Web, Alvryx DeepCore, Alvryx X, Products & Solutions e Innovation.',
};

export default function EcosystemPage() {
  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="px-6 sm:px-10 lg:px-20 pb-20 border-b border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8] mb-10">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#9BB0C1]">Ecosystem</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8FD8E8]">
                ARQUITECTURA EMPRESARIAL HÍBRIDA
              </div>
              <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
                Un ecosistema modular de{' '}
                <span className="text-[#8FD8E8]">divisiones y productos.</span>
              </h1>
              <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
                ALVRYX coordina unidades técnicas internas y productos con identidad propia para crecer durante los próximos años sin fragmentar su base arquitectónica.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto space-y-8">
            {CORPORATE_DIVISIONS.map((div) => (
              <article
                id={div.id}
                key={div.id}
                className="p-2 rounded-[28px] border border-white/10 bg-white/[0.025] scroll-mt-28"
              >
                <div className="p-7 sm:p-10 rounded-[20px] bg-[#0F1720] border border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-2xl bg-[#0A1016] border border-white/10 flex items-center justify-center text-[#8FD8E8]">
                        <AlvryxDivisionIcon name={div.icon} size={22} />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
                          {div.index} · {div.status}
                        </div>
                        <h2 className="font-display text-3xl font-semibold text-white tracking-[-0.03em]">
                          {div.name}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm text-[#B8C7D4] leading-relaxed">{div.summary}</p>
                    <p className="text-xs text-[#8FA4B5] border-l-2 border-[#0070F3]/60 pl-3 leading-relaxed">
                      {div.honestNote}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
                      LÍNEAS DE TRABAJO
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#D6E2EC]">
                      {div.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0070F3] shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-white hover:bg-[#0070F3] hover:border-[#0070F3] transition-colors"
                    >
                      <span>Abrir</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
