import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlvryxDivisionIcon, type DivisionIconName } from '@/components/brand/AlvryxDivisionIcons';

export const metadata: Metadata = {
  title: 'Identidad de Marca',
  description:
    'Sistema visual oficial de ALVRYX: lockups recortados originales, paleta grafito/azul, iconografía geométrica de Figma y renders 3D de Blender.',
};

const PALETTE = [
  { name: 'Grafito Base', hex: '#0A0F14', role: 'Superficie principal oscura' },
  { name: 'Grafito Elevado', hex: '#101820', role: 'Paneles y divisiones' },
  { name: 'Papel Editorial', hex: '#EFECE6', role: 'Bandas editoriales claras' },
  { name: 'Azul ALVRYX', hex: '#0070F3', role: 'Acento de marca oficial' },
  { name: 'Luz Fría (Ice)', hex: '#8FD8E8', role: 'Índices técnicos y foco' },
];

const ICON_SHOWCASE: { name: DivisionIconName; label: string }[] = [
  { name: 'core', label: 'Alvryx Core' },
  { name: 'host', label: 'Zalvryx Host' },
  { name: 'web', label: 'Alvryx Co. Web' },
  { name: 'deepcore', label: 'Alvryx DeepCore' },
  { name: 'x', label: 'Alvryx X' },
  { name: 'products', label: 'Products' },
  { name: 'innovation', label: 'Innovation' },
  { name: 'auth', label: 'Identity & Auth' },
];

export default function BrandPage() {
  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36 pb-24 px-6 sm:px-10 lg:px-20">
        <div className="max-w-[1360px] mx-auto space-y-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8]">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#9BB0C1]">Identidad de Marca</span>
          </nav>

          <header className="max-w-4xl space-y-5 pb-12 border-b border-white/10">
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8FD8E8]">
              ALVRYX · SISTEMA VISUAL OFICIAL
            </div>
            <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
              Identidad real,{' '}
              <span className="text-[#8FD8E8]">cero recreaciones baratas.</span>
            </h1>
            <p className="text-base text-[#B8C7D4] max-w-2xl leading-relaxed">
              Conservamos directamente los activos oficiales recortados del logotipo ALVRYX, complementados con un sistema de tokens e iconografía original en Figma y renders 3D de estudio en Blender 5.3.
            </p>
          </header>

          {/* Lockups Oficiales */}
          <section className="space-y-6">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
              01 · LOCKUPS OFICIALES RECORTADOS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-[24px] border border-white/10 bg-[#0F1720] flex flex-col items-center justify-center gap-5 min-h-[210px]">
                <img src="/brand/alvryx-official-horizontal-darkbg.png" alt="Lockup horizontal ALVRYX sobre fondo oscuro" width={220} height={50} className="h-11 w-auto object-contain" />
                <span className="font-mono text-[10px] uppercase text-[#9BB0C1]">Horizontal · Superficie Oscura</span>
              </div>
              <div className="p-8 rounded-[24px] border border-black/10 bg-[#EFECE6] flex flex-col items-center justify-center gap-5 min-h-[210px]">
                <img src="/brand/alvryx-official-horizontal.png" alt="Lockup horizontal ALVRYX sobre fondo claro" width={220} height={50} className="h-11 w-auto object-contain" />
                <span className="font-mono text-[10px] uppercase text-[#4B5B6B]">Horizontal · Papel Editorial</span>
              </div>
              <div className="p-8 rounded-[24px] border border-white/10 bg-[#0F1720] flex flex-col items-center justify-center gap-5 min-h-[210px]">
                <img src="/brand/alvryx-official-stacked-darkbg.png" alt="Lockup vertical ALVRYX" width={160} height={106} className="h-24 w-auto object-contain" />
                <span className="font-mono text-[10px] uppercase text-[#9BB0C1]">Vertical · Emblema Principal</span>
              </div>
            </div>
          </section>

          {/* Iconografía Original de Divisiones */}
          <section className="space-y-6">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
              02 · ICONOGRAFÍA ORIGINAL DE DIVISIONES (FIGMA · 24×24)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ICON_SHOWCASE.map((item) => (
                <div key={item.name} className="p-5 rounded-2xl border border-white/10 bg-[#0F1720] flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#0A1016] border border-white/10 flex items-center justify-center text-[#F4F7F9]">
                    <AlvryxDivisionIcon name={item.name} size={20} />
                  </span>
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Paleta Oficial */}
          <section className="space-y-6">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
              03 · PALETA CROMÁTICA Y TOKENS
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {PALETTE.map((c) => (
                <div key={c.name} className="p-4 rounded-2xl border border-white/10 bg-[#0F1720] space-y-3">
                  <div className="h-20 rounded-xl border border-white/15" style={{ backgroundColor: c.hex }} />
                  <div>
                    <div className="text-sm font-semibold text-white">{c.name}</div>
                    <div className="font-mono text-xs text-[#8FD8E8]">{c.hex}</div>
                    <div className="text-[11px] text-[#9BB0C1] mt-0.5">{c.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Renders 3D de Blender */}
          <section className="space-y-6">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
              04 · ESCULTURA 3D EN BLENDER 5.3
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 overflow-hidden rounded-[24px] border border-white/10 bg-[#060B11]">
                <img src="/brand/alvryx-3d-hero.webp" alt="Render 3D Hero ALVRYX en Blender" width={1600} height={1000} className="w-full h-auto object-cover" />
              </div>
              <div className="md:col-span-5 overflow-hidden rounded-[24px] border border-white/10 bg-[#060B11]">
                <img src="/brand/alvryx-3d-emblem.webp" alt="Render 3D Emblema ALVRYX en Blender" width={1024} height={1024} className="w-full h-auto object-cover" />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-[#9BB0C1]">
              <span>Proyecto fuente conservado en <code className="font-mono text-[#8FD8E8]">public/brand/blender/alvryx-brand-3d.blend</code></span>
              <Link href="/ecosystem" className="inline-flex items-center gap-1.5 text-[#8FD8E8] hover:text-white">
                <span>Explorar ecosistema</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
