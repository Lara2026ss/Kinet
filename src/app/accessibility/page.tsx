import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Accessibility',
  description:
    'Declaración de accesibilidad de ALVRYX: estándares WCAG 2.2 AA, teclado, contraste, áreas táctiles y preferencia de movimiento reducido.',
};

export default function AccessibilityPage() {
  return (
    <div className="site-shell bg-[#EFECE6] text-[#0A0F14]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36 pb-24 px-6 sm:px-10 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#0055D4] mb-10">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#4B5B6B]">Accessibility</span>
          </nav>

          <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#0055D4] mb-4">
            ACCESIBILIDAD · WCAG 2.2 NIVEL AA
          </div>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-semibold tracking-[-0.055em] leading-[0.96] mb-8">
            Declaración de Accesibilidad
          </h1>

          <div className="space-y-8 text-sm text-[#2B3744] leading-relaxed">
            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">1. Medidas implementadas</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Semántica y landmarks:</strong> uso de <code className="font-mono text-xs">&lt;header&gt;</code>, <code className="font-mono text-xs">&lt;nav&gt;</code>, <code className="font-mono text-xs">&lt;main&gt;</code>, <code className="font-mono text-xs">&lt;footer&gt;</code>, jerarquía secuencial de encabezados y enlace de salto al contenido principal.</li>
                <li><strong>Teclado y foco visible:</strong> toda la navegación, mega-menú, drawer móvil (<code className="font-mono text-xs">&lt;dialog&gt;</code>), paleta de comandos (<kbd className="font-mono text-xs">Ctrl+K</kbd> / <kbd className="font-mono text-xs">⌘K</kbd>) y formularios son operables mediante teclado con indicadores claros de <code className="font-mono text-xs">:focus-visible</code>.</li>
                <li><strong>Movimiento reducido:</strong> respetamos <code className="font-mono text-xs">prefers-reduced-motion: reduce</code> desactivando animaciones no esenciales y omitiendo la intro animada automática.</li>
                <li><strong>Objetivos táctiles y móvil:</strong> controles interactivos dimensionados con mínimo 44×44 px y adaptación a áreas seguras (<code className="font-mono text-xs">env(safe-area-inset-*)</code>) en iOS y Android.</li>
                <li><strong>Formularios accesibles:</strong> etiquetas explícitas asociadas por <code className="font-mono text-xs">htmlFor/id</code>, atributos <code className="font-mono text-xs">autocomplete</code> y mensajes de error anunciados con <code className="font-mono text-xs">role=&quot;alert&quot;</code>.</li>
              </ul>
            </section>

            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">2. Limitaciones conocidas</h2>
              <p>
                Los experimentos visuales en Canvas 2D (como Pretext Editorial Engine) son demostraciones gráficas interactivas cuya interacción principal es visual/táctil; sus explicaciones y objetivos se mantienen disponibles en texto plano en la misma página.
              </p>
            </section>

            <section className="pt-6 border-t border-black/15 space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0F14]">3. Reportar una barrera</h2>
              <p>
                Si detectas algún problema de accesibilidad o contraste en cualquier pantalla o dispositivo, puedes comunicarlo a través de <Link href="/contact" className="text-[#0055D4] underline">la página de contacto</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
