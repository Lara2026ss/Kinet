import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, MapPin, Star, Users } from 'lucide-react';
import { KineticSiteShell } from '@/components/kinet/KineticSiteShell';

export default function KineticGymsPage() {
  return (
    <KineticSiteShell>
      <section className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="max-w-[660px] space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B]">
            <MapPin size={12} className="text-[#FF4D1C]" />
            Explorar Gimnasios
          </span>
          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#18181B]">
            Encuentra tu próximo gimnasio y{' '}
            <span className="kinet-gradient-greeting">entrena en grupo.</span>
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed">
            Mapa interactivo con Google Maps, geolocalización real, filtros por radio, check-ins personales y coordinación grupal en un solo lugar.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="kinet-tactile-btn inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#FF4D1C] text-white text-sm font-medium"
            >
              <span>Abrir explorador en la app</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Compass,
              title: 'Ubicación real y radio exacto',
              desc: 'Busca por tu ubicación o cualquier colonia/ciudad en radios de 2, 5 o 10 km con vista Mapa y Satélite.',
            },
            {
              icon: Star,
              title: 'Check-in y tus estrellas locales',
              desc: 'Lleva registro de cuántas veces visitas cada gimnasio, guarda tus favoritos y abre reseñas o ruta en Google Maps.',
            },
            {
              icon: Users,
              title: 'Orbe "+ Ir en grupo"',
              desc: 'Suma compañeros con un toque, elige horario y copia una invitación lista con la ubicación del gimnasio.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-[22px] border border-[#EAECEF] bg-[#FAFAFB] space-y-3"
            >
              <span className="w-10 h-10 rounded-2xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#FF4D1C]">
                <Icon size={18} />
              </span>
              <h2 className="font-display text-lg font-semibold text-[#18181B]">{title}</h2>
              <p className="text-sm text-[#52525B] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </KineticSiteShell>
  );
}
