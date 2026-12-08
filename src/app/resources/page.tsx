import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Documentación técnica, descargas verificadas, identidad visual, changelog, showcase y soporte real de ALVRYX.',
};

const RESOURCE_ENTRIES = [
  {
    index: '01',
    title: 'Documentación Técnica',
    href: '/docs',
    tag: 'Guías & Especificaciones',
    description: 'Archivo consultable y filtrable con guías técnicas, arquitectura y notas de estado del ecosistema ALVRYX.',
  },
  {
    index: '02',
    title: 'Descargas Verificadas',
    href: '/downloads',
    tag: 'Artefactos & SHA-256',
    description: 'Acceso directo a paquetes disponibles en este repositorio (como Cold-Gas Lab 3D ZIP con suma SHA-256 verificable).',
  },
  {
    index: '03',
    title: 'Showcase Interactivo',
    href: '/showcase',
    tag: 'Demostraciones en vivo',
    description: 'Pruebas ejecutables en el navegador, incluido el motor tipográfico experimental Pretext Editorial Engine.',
  },
  {
    index: '04',
    title: 'Identidad de Marca',
    href: '/brand',
    tag: 'Logotipo & Tokens',
    description: 'Activos oficiales recortados de ALVRYX, paleta cromática grafito/azul, iconografía original y renders 3D de Blender.',
  },
  {
    index: '05',
    title: 'Changelog',
    href: '/changelog',
    tag: 'Registro de cambios',
    description: 'Historial transparente de actualizaciones y estado de publicación del repositorio.',
  },
  {
    index: '06',
    title: 'Preguntas Frecuentes y Soporte',
    href: '/faq',
    tag: 'Ayuda & Límites',
    description: 'Respuestas claras sobre el estado real de los productos, descargas, autenticación y canales de contacto.',
  },
];

export default function ResourcesPage() {
  return (
    <div className="site-shell bg-[#EFECE6] text-[#0A0F14]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36 pb-24 px-6 sm:px-10 lg:px-20">
        <div className="max-w-[1360px] mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#0055D4] mb-10">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#4B5B6B]">Resources</span>
          </nav>

          <header className="max-w-3xl space-y-5 pb-14 border-b border-black/15">
            <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#0055D4]">
              ALVRYX · CENTRO DE RECURSOS
            </div>
            <h1 className="font-display text-[clamp(2.6rem,6.5vw,5rem)] font-semibold tracking-[-0.055em] leading-[0.95]">
              Documentación y recursos{' '}
              <span className="text-[#0055D4]">reales.</span>
            </h1>
            <p className="text-base text-[#2B3744] leading-relaxed">
              Todos los recursos listados aquí corresponden a páginas, documentos o archivos efectivamente presentes en la plataforma ALVRYX.
            </p>
          </header>

          <div className="divide-y divide-black/15">
            {RESOURCE_ENTRIES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-8 hover:px-2 transition-all"
              >
                <span className="md:col-span-1 font-mono text-xs text-[#0055D4]">{item.index}</span>
                <div className="md:col-span-4">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#4B5B6B] mb-1">
                    {item.tag}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold group-hover:text-[#0055D4] transition-colors">
                    {item.title}
                  </h2>
                </div>
                <p className="md:col-span-6 text-sm text-[#2B3744] leading-relaxed">{item.description}</p>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight size={18} className="text-[#0055D4]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
