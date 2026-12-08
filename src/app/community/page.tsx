import React from 'react';
import Link from 'next/link';
import { ArrowRight, Images, ListChecks, Smile, Users, Video } from 'lucide-react';
import { KineticSiteShell } from '@/components/kinet/KineticSiteShell';

export default function KineticCommunityPage() {
  return (
    <KineticSiteShell>
      <section className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="max-w-[680px] space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B]">
            <Users size={12} className="text-[#FF4D1C]" />
            Comunidad Kinetic
          </span>
          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#18181B]">
            Grupos reales para entrenar{' '}
            <span className="kinet-gradient-greeting">acompañado.</span>
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed">
            Crea grupos públicos o privados con código de invitación, comparte tus marcas personales, vota encuestas, sube varias fotos a la vez y entra a llamada o videollamada sin salir del chat.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="kinet-tactile-btn inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#FF4D1C] text-white text-sm font-medium"
            >
              <span>Entrar a Comunidad</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: ListChecks,
              title: 'Listas de grupo',
              desc: 'Tareas y retos compartidos con barra de progreso y etiquetas por categoría.',
            },
            {
              icon: Video,
              title: 'Llamada y Video',
              desc: 'Sala con cámara, micrófono, compartir pantalla y píldora flotante activa.',
            },
            {
              icon: Images,
              title: 'Multi-imagen real',
              desc: 'Sube hasta 4 fotos por publicación con animación de subida y galería.',
            },
            {
              icon: Smile,
              title: 'Stickers y Emojis',
              desc: 'Stickers de gimnasio, reacciones rápidas, encuestas y tarjetas de PR.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-5 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] space-y-2.5"
            >
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#FF4D1C]">
                <Icon size={17} />
              </span>
              <h2 className="font-display text-base font-semibold text-[#18181B]">{title}</h2>
              <p className="text-xs text-[#52525B] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </KineticSiteShell>
  );
}
