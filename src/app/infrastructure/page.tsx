import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon } from '@/components/brand/AlvryxDivisionIcons';

export const metadata: Metadata = {
  title: 'Zalvryx Host — Infrastructure',
  description:
    'Presentación oficial de Zalvryx Host: división de infraestructura, herramientas técnicas y entorno operativo de ALVRYX.',
};

export default function InfrastructurePage() {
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
              <span className="text-[#9BB0C1]">Zalvryx Host</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                  <AlvryxDivisionIcon name="host" size={18} />
                  <span>DIV—01 · INFRASTRUCTURE &amp; TOOLING</span>
                </div>
                <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
                  Zalvryx Host
                </h1>
                <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
                  División de infraestructura, hosting técnico y herramientas operativas dentro del ecosistema ALVRYX. Diseñada para sostener despliegues reproducibles, automatización de entornos y servicios internos.
                </p>
              </div>
              <div className="lg:col-span-4 p-5 rounded-2xl border border-white/10 bg-[#0E161E] font-mono text-xs space-y-2">
                <div className="text-[#8FD8E8]">ESTADO DEL PROYECTO</div>
                <div className="text-white font-sans text-sm">
                  División activa en evolución interna. No se comercializan planes de hosting público ni SLAs externos desde este sitio.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 sm:px-10 lg:px-20">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: 'Operación de Entornos',
                body: 'Herramientas de automatización, gestión de archivos, procesos y diagnóstico técnico para el flujo de ingeniería de ALVRYX.',
              },
              {
                index: '02',
                title: 'Despliegue & Entrega',
                body: 'Configuraciones claras de compilación y despliegue web (como Next.js en Render) verificadas directamente contra el repositorio.',
              },
              {
                index: '03',
                title: 'Transparencia Técnica',
                body: 'Ninguna capacidad de servidor, base de datos o almacenamiento se anuncia como activa hasta estar integrada y verificada en producción.',
              },
            ].map((item) => (
              <div key={item.index} className="p-8 rounded-[24px] border border-white/10 bg-[#0F1720] space-y-4">
                <span className="font-mono text-xs text-[#8FD8E8]">{item.index}</span>
                <h2 className="font-display text-2xl font-semibold text-white">{item.title}</h2>
                <p className="text-sm text-[#B8C7D4] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="max-w-[1360px] mx-auto mt-12 p-8 rounded-[24px] border border-white/10 bg-[#0E161E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
                PRODUCTOS RELACIONADOS
              </div>
              <p className="text-sm text-[#C6D4DF] mt-1">
                Consulta las fichas verificadas del catálogo de software y servicios listados en ALVRYX.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#0070F3] text-white text-sm font-semibold hover:bg-[#1A82FF] transition-colors shrink-0"
            >
              <span>Ver catálogo de productos</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
