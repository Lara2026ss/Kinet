import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';
import { ClipReveal, HairlineDraw } from '@/motion/EditorialReveal';

export const metadata: Metadata = {
  title: 'Alvryx DeepCore — AI & Research',
  description:
    'Alvryx DeepCore: investigación y desarrollo de inteligencia artificial y presentación de la próxima IA gratuita de ALVRYX en desarrollo.',
};

export default function ResearchPage() {
  return (
    <div className="site-shell bg-[#070C12] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="px-6 sm:px-10 lg:px-20 pb-20 border-b border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8] mb-10">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/ecosystem" className="hover:text-white">Ecosystem</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#9BB0C1]">Alvryx DeepCore</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                  <AlvryxDivisionIcon name="deepcore" size={18} />
                  <span>DIV—03 · AI &amp; RESEARCH</span>
                </div>
                <ClipReveal immediate>
                  <h1 className="font-display text-[clamp(2.6rem,6.2vw,5rem)] font-semibold tracking-[-0.042em] leading-[0.95]">
                    Alvryx DeepCore
                  </h1>
                </ClipReveal>
                <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
                  Unidad de investigación y desarrollo en inteligencia artificial de ALVRYX. Su objetivo es explorar y construir herramientas de IA accesibles con rigor técnico y total transparencia sobre su etapa real de madurez.
                </p>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="p-2 rounded-[30px] border border-[#0070F3]/30 bg-white/[0.03] max-w-[360px] w-full">
                  <div className="overflow-hidden rounded-[22px] bg-[#05090E] border border-white/10 aspect-square">
                    <picture>
                      <source srcSet="/brand/alvryx-3d-emblem.webp" type="image/webp" />
                      <img
                        src="/brand/alvryx-3d-emblem.png"
                        alt="Emblema 3D ALVRYX DeepCore"
                        width={1024}
                        height={1024}
                        className="w-full h-full object-cover"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Presentación dedicada: Próxima IA Gratuita de ALVRYX (En desarrollo) */}
        <section className="py-24 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto p-2.5 rounded-[34px] border border-[#0070F3]/35 bg-[linear-gradient(135deg,rgba(0,112,243,0.12),rgba(10,15,20,0.6))]">
            <div className="p-8 sm:p-14 rounded-[26px] bg-[#0B121A] border border-white/[0.08] space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="px-3.5 py-1.5 rounded-full border border-[#0070F3]/40 bg-[#0070F3]/15 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FD8E8]">
                  Proyecto futuro · En desarrollo
                </span>
                <span className="font-mono text-[11px] text-[#9BB0C1]">
                  DISPONIBILIDAD: AÚN NO LANZADA
                </span>
              </div>

              <div className="max-w-3xl space-y-4">
                <h2 className="font-display text-[clamp(2rem,4.8vw,3.6rem)] font-semibold tracking-[-0.045em] leading-[1.0]">
                  Próxima Inteligencia Artificial Gratuita de ALVRYX
                </h2>
                <p className="text-[15px] text-[#C6D4DF] leading-relaxed">
                  ALVRYX tiene previsto desarrollar una nueva inteligencia artificial de acceso gratuito dentro de Alvryx DeepCore. Actualmente el proyecto se encuentra en fase de investigación y planeación arquitectónica.
                </p>
              </div>

              <HairlineDraw className="h-px w-full bg-white/12" />

              <div className="divide-y divide-white/10">
                {[
                  {
                    idx: '01',
                    label: 'Estado actual',
                    title: 'En desarrollo inicial',
                    body: 'No existe todavía una versión pública, API abierta ni fecha oficial de lanzamiento.',
                  },
                  {
                    idx: '02',
                    label: 'Principio de acceso',
                    title: 'Enfoque gratuito',
                    body: 'Concebida como una herramienta abierta dentro del ecosistema, sin presentar planes de suscripción ficticios.',
                  },
                  {
                    idx: '03',
                    label: 'Compromiso de rigor',
                    title: 'Sin especificaciones inventadas',
                    body: 'Las capacidades técnicas y pruebas reales se publicarán únicamente cuando estén construidas y verificadas.',
                  },
                ].map((item) => (
                  <div key={item.idx} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                    <span className="md:col-span-1 font-mono text-xs text-[#0070F3] font-semibold">
                      {item.idx}
                    </span>
                    <div className="md:col-span-4 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FD8E8]">
                        {item.label}
                      </div>
                      <div className="font-display text-lg font-medium text-white">
                        {item.title}
                      </div>
                    </div>
                    <p className="md:col-span-7 text-sm text-[#9BB0C1] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/innovation"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-white/15 bg-white/[0.05] text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <span>Explorar laboratorio Innovation</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-white/15 text-sm font-medium text-[#8FD8E8] hover:text-white transition-colors"
                >
                  <span>Contacto de investigación</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
