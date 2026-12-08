import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Dumbbell, MapPin, TrendingUp, Users, Video } from 'lucide-react';
import { KineticSiteShell } from '@/components/kinet/KineticSiteShell';

const FEATURE_BLOCKS = [
  {
    icon: Dumbbell,
    tag: 'Sesión viva',
    title: 'Rutinas dinámicas y registro táctil',
    desc: 'Planes generados según tu objetivo, días y equipo. Incluye cronómetro de sesión, descanso personalizable, energía del día, calificación RPE 1–5 y desglose de volumen por ejercicio.',
    bullets: ['Acordeón limpio por ejercicio', 'Completar siguiente serie en 1 clic', 'Exportación CSV, JSON, texto y PDF'],
    color: '#FF4D1C',
  },
  {
    icon: TrendingUp,
    tag: 'Progreso visual',
    title: 'Mapa de progreso 3×3 y matriz de píxeles',
    desc: 'Visualiza cómo cada ejercicio alimenta tus marcas máximas y volumen semanal con un grafo ortogonal interactivo y una matriz de columnas táctiles.',
    bullets: ['Trazado de dependencias al pasar cursor', 'Vista Semana y Tendencia', 'Tarjetas KPI con aislamiento de borde'],
    color: '#2563EB',
  },
  {
    icon: MapPin,
    tag: 'Gimnasios reales',
    title: 'Google Maps integrado con check-in y grupo',
    desc: 'Encuentra gimnasios cercanos reales con tu ubicación, guarda favoritos, registra visitas con estrellas personales y arma sesiones en grupo.',
    bullets: ['HUD flotante en Satin Glass', 'Filtros < 2 km, Favoritos y Visitados', 'Orbe interactivo "+ Ir en grupo"'],
    color: '#059669',
  },
  {
    icon: Users,
    tag: 'Comunidad real',
    title: 'Grupos reales, tareas, stickers y videollamada',
    desc: 'Crea grupos públicos o privados con código de invitación real, listas de tareas compartidas, subida múltiple de imágenes, encuestas y sala de voz/video.',
    bullets: ['Subida real de hasta 4 fotos por post', 'Sala de llamada y videollamada 3-estados', 'Stickers Gym, emojis y reacciones'],
    color: '#7C3AED',
  },
];

export default function KineticFeaturesPage() {
  return (
    <KineticSiteShell>
      <section className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14">
        <div className="max-w-[680px] space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1C]" />
            Funciones de Kinetic
          </span>
          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#18181B]">
            Todo lo que necesitas en el gimnasio,{' '}
            <span className="kinet-gradient-greeting">sin relleno.</span>
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed">
            Diseñado para responder al instante en celular, web y PC. Cada módulo de Kinetic está conectado entre sí para que entrenes más y pierdas cero tiempo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURE_BLOCKS.map(({ icon: Icon, tag, title, desc, bullets, color }) => (
            <article
              key={title}
              className="p-6 sm:p-7 rounded-[24px] border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white hover:border-[#D4D4D8] transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ backgroundColor: `${color}15`, color }}
                  className="w-10 h-10 rounded-2xl flex items-center justify-center"
                >
                  <Icon size={19} />
                </span>
                <span className="font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-white border border-[#EAECEF] text-[#71717A]">
                  {tag}
                </span>
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-[#18181B]">
                  {title}
                </h2>
                <p className="text-sm text-[#52525B] leading-relaxed">{desc}</p>
              </div>
              <ul className="space-y-1.5 pt-1">
                {bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-[#3F3F46]">
                    <Check size={13} style={{ color }} className="shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="p-7 sm:p-9 rounded-[26px] border border-[#EAECEF] bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase text-[#FF4D1C]">
              <Video size={13} /> Listo en tiempo real
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#18181B]">
              Pruébalo ahora mismo en tu navegador
            </h2>
            <p className="text-sm text-[#71717A]">
              Entra directo o conecta tu cuenta de Google para sincronizar tu foto y grupos.
            </p>
          </div>
          <Link
            href="/"
            className="kinet-tactile-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#FF4D1C] text-white text-sm font-medium shrink-0"
          >
            <span>Abrir Kinetic</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </KineticSiteShell>
  );
}
