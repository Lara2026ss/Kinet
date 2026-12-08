import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';
import { PROJECTS_CATALOG } from '@/data/ecosystemData';

export const metadata: Metadata = {
  title: 'Innovation',
  description:
    'Espacio de proyectos experimentales, prototipos e investigación aplicada de ALVRYX, separados claramente de los productos oficiales.',
};

export default function InnovationPage() {
  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="px-6 sm:px-10 lg:px-20 pb-16 border-b border-white/10">
          <div className="max-w-[1360px] mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8] mb-10">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/ecosystem" className="hover:text-white">Ecosystem</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#9BB0C1]">Innovation</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                <AlvryxDivisionIcon name="innovation" size={18} />
                <span>DIV—06 · PROTOTIPOS Y EXPERIMENTACIÓN</span>
              </div>
              <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
                Innovation Lab
              </h1>
              <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
                Aquí se documentan prototipos experimentales, pruebas visuales y conceptos de ingeniería en curso. Cada entrada se distingue explícitamente de los productos oficiales de ALVRYX.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto">
            <div className="p-5 rounded-2xl border border-[#8FD8E8]/25 bg-[#0F1720] mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#C6D4DF]">
                <strong className="text-white">Frontera de madurez:</strong> los prototipos listados abajo son trabajo experimental y de investigación; para software oficial o paquetes verificados visita el catálogo de Productos.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#8FD8E8] hover:text-white shrink-0"
              >
                <span>Ir a Products</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="border-t border-white/10 divide-y divide-white/10">
              {PROJECTS_CATALOG.map((project, idx) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-7 px-2 hover:bg-white/[0.025] transition-colors"
                >
                  <span className="md:col-span-1 font-mono text-xs text-[#8FD8E8]">0{idx + 1}</span>
                  <div className="md:col-span-4">
                    <div className="font-mono text-[10px] uppercase text-[#9BB0C1] mb-1">{project.category}</div>
                    <h2 className="font-display text-2xl font-semibold text-white group-hover:text-[#8FD8E8] transition-colors">
                      {project.title}
                    </h2>
                  </div>
                  <p className="md:col-span-5 text-sm text-[#B8C7D4] leading-relaxed">{project.summary}</p>
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3">
                    <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full border border-white/15 text-[#8FD8E8]">
                      {project.status}
                    </span>
                    <ArrowUpRight size={16} className="text-[#8FD8E8]" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
