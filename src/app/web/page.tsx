import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';

export const metadata: Metadata = {
  title: 'Alvryx Co. Web — Digital Experiences',
  description:
    'División de diseño web, interfaces, sistemas visuales y experiencias digitales dentro del ecosistema ALVRYX.',
};

export default function WebDivisionPage() {
  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="px-6 sm:px-10 lg:px-20 pb-20 border-b border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8] mb-10">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/ecosystem" className="hover:text-white">Ecosystem</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#9BB0C1]">Alvryx Co. Web</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                <AlvryxDivisionIcon name="web" size={18} />
                <span>DIV—02 · DIGITAL EXPERIENCES</span>
              </div>
              <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
                Alvryx Co. Web
              </h1>
              <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
                División dedicada al diseño web, arquitectura de interfaces, sistemas visuales en Figma y desarrollo de experiencias interactivas con altos estándares de rendimiento y accesibilidad.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#EFECE6] text-[#0A0F14] py-24 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Diseño Web & Arquitectura', body: 'Estructuras claras de información, navegación adaptable y ritmo editorial pensado para lectura real en escritorio y móvil.' },
              { title: 'Sistemas Visuales en Figma', body: 'Tokens semánticos, iconografía original y componentes organizados con trazabilidad directa hacia CSS y React.' },
              { title: 'Desarrollo de Experiencias', body: 'Implementación con Next.js, React 19, Motion y APIs web modernas respetando prefers-reduced-motion y Core Web Vitals.' },
              { title: 'Trabajos Reales Verificables', body: 'Esta propia plataforma corporativa de ALVRYX y el experimento tipográfico Pretext Editorial Engine son pruebas públicas ejecutables.' },
            ].map((item) => (
              <div key={item.title} className="p-8 rounded-[24px] bg-white border border-black/10 space-y-3">
                <h2 className="font-display text-2xl font-semibold">{item.title}</h2>
                <p className="text-sm text-[#2B3744] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="max-w-[1360px] mx-auto mt-10 flex flex-wrap gap-4">
            <Link
              href="/showcase"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full bg-[#0A0F14] text-white text-sm font-semibold hover:bg-[#0055D4] transition-colors"
            >
              <span>Explorar Showcase interactivo</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/brand"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-black/20 text-sm font-medium text-[#0A0F14] hover:bg-black/5 transition-colors"
            >
              <span>Ver sistema visual de ALVRYX</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
