import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Política de cookies y almacenamiento local de ALVRYX basada estrictamente en el comportamiento técnico real de esta aplicación.',
};

export default function CookiesPage() {
  return (
    <div className="site-shell bg-[#EFECE6] text-[#0A0F14]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36 pb-24 px-6 sm:px-10 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#0055D4] mb-10">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#4B5B6B]">Cookie Policy</span>
          </nav>

          <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#0055D4] mb-4">
            LEGAL · COOKIES Y ALMACENAMIENTO LOCAL
          </div>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-semibold tracking-[-0.055em] leading-[0.96] mb-8">
            Política de Cookies
          </h1>

          <div className="p-5 rounded-2xl border border-black/15 bg-white/70 mb-10 text-sm text-[#2B3744] leading-relaxed">
            <strong className="text-[#0A0F14]">Transparencia técnica:</strong> esta página describe únicamente las cookies y claves de almacenamiento que realmente utiliza el código actual de ALVRYX. No instalamos píxeles publicitarios ni rastreadores de terceros.
          </div>

          <div className="space-y-8 text-sm text-[#2B3744] leading-relaxed">
            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">1. Cookie técnica de sesión (`alvryx_session`)</h2>
              <p>
                Cuando inicias sesión o registras una cuenta temporal en el entorno actual, el servidor emite la cookie HTTP-Only <code className="font-mono text-xs bg-black/5 px-1.5 py-0.5 rounded">alvryx_session</code> para asociar tu navegador con la sesión activa en memoria del servidor. Al cerrar sesión, la cookie se invalida.
              </p>
            </section>

            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">2. Almacenamiento local del navegador</h2>
              <p>
                La interfaz utiliza almacenamiento local únicamente en tu dispositivo para dos fines opcionales:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><code className="font-mono text-xs">alvryx_brand_intro_seen_v5</code> (<code className="font-mono text-xs">sessionStorage</code>): evita repetir la animación introductoria al navegar entre páginas dentro de la misma pestaña.</li>
                <li><code className="font-mono text-xs">alvryx_local_avatar_preview_v1</code> (<code className="font-mono text-xs">localStorage</code>): guarda localmente la vista previa recortada de tu imagen de perfil si decides probarla en <Link href="/account" className="text-[#0055D4] underline">/account</Link>. Esta imagen nunca se envía a servidores externos.</li>
              </ul>
            </section>

            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">3. Control del usuario</h2>
              <p>
                Puedes borrar las cookies y el almacenamiento local en cualquier momento desde la configuración de tu navegador o eliminar la vista previa del avatar directamente desde la página de perfil.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
