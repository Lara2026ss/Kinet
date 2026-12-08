import React from 'react';
import Link from 'next/link';
import { ArrowRight, Globe, Laptop, Smartphone } from 'lucide-react';
import { KineticSiteShell } from '@/components/kinet/KineticSiteShell';
import { KinetLogo } from '@/components/kinet/KinetLogo';

export default function KineticDownloadPage() {
  return (
    <KineticSiteShell>
      <section className="w-full max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="max-w-[680px] space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B]">
            Celular · Web · PC
          </span>
          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#18181B]">
            Lleva <span className="kinet-gradient-greeting">Kinetic</span> a todas tus pantallas.
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed">
            Usa Kinetic directo en el navegador o instálalo en tu pantalla de inicio en iOS, Android y escritorio Windows/Mac con tu cuenta de Google sincronizada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-[24px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
            <div className="flex items-center justify-between">
              <KinetLogo size={42} showWordmark={false} accentColor="#FF4D1C" />
              <Smartphone size={18} className="text-[#71717A]" />
            </div>
            <h2 className="font-display text-lg font-semibold text-[#18181B]">Celular (iOS y Android)</h2>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Abre Kinetic en Safari o Chrome y toca <strong>Añadir a pantalla de inicio</strong> para tener el icono naranja táctil a pantalla completa.
            </p>
          </div>

          <div className="p-6 rounded-[24px] border border-[#EAECEF] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.04)] space-y-4">
            <div className="flex items-center justify-between">
              <KinetLogo size={42} showWordmark={false} accentColor="#FF4D1C" />
              <Globe size={18} className="text-[#FF4D1C]" />
            </div>
            <h2 className="font-display text-lg font-semibold text-[#18181B]">Web instantánea</h2>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Entra desde cualquier navegador con cero descargas, cambio instantáneo de vistas y actualizaciones en tiempo real.
            </p>
            <Link
              href="/"
              className="kinet-tactile-btn inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#FF4D1C] text-white text-xs font-medium"
            >
              <span>Abrir Web App</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-6 rounded-[24px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
            <div className="flex items-center justify-between">
              <KinetLogo size={42} showWordmark={false} accentColor="#FF4D1C" />
              <Laptop size={18} className="text-[#71717A]" />
            </div>
            <h2 className="font-display text-lg font-semibold text-[#18181B]">PC y Mac (App de escritorio)</h2>
            <p className="text-xs text-[#52525B] leading-relaxed">
              En Chrome o Edge haz clic en el icono <strong>Instalar Kinetic</strong> en la barra de direcciones para abrirlo como ventana independiente.
            </p>
          </div>
        </div>
      </section>
    </KineticSiteShell>
  );
}
