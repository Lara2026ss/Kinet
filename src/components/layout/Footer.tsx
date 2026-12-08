import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#FAFAFB] border-t border-[#EAECEF] text-[#18181B] pt-16 pb-[max(32px,env(safe-area-inset-bottom))] px-6 sm:px-10 lg:px-20">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EAECEF]">
          <div className="md:col-span-4 space-y-4">
            <Link href="/" aria-label="ALVRYX, inicio" className="inline-block">
              <img
                src="/brand/alvryx-official-horizontal.png"
                alt="ALVRYX"
                width={136}
                height={32}
                className="h-[28px] w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#52525B] max-w-xs leading-relaxed">
              Empresa tecnológica que articula infraestructura, experiencias digitales, investigación en inteligencia artificial, productos propios e innovación experimental.
            </p>
            <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
              ALVRYX ECOSYSTEM · ARQUITECTURA MODULAR
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">Empresa</h3>
              <ul className="space-y-2.5 text-[#52525B]">
                <li><Link href="/company" className="hover:text-[#18181B] transition-colors">Company</Link></li>
                <li><Link href="/ecosystem" className="hover:text-[#18181B] transition-colors">Ecosystem</Link></li>
                <li><Link href="/brand" className="hover:text-[#18181B] transition-colors">Identidad de Marca</Link></li>
                <li><Link href="/contact" className="hover:text-[#18181B] transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">Divisiones</h3>
              <ul className="space-y-2.5 text-[#52525B]">
                <li><Link href="/infrastructure" className="hover:text-[#18181B] transition-colors">Zalvryx Host</Link></li>
                <li><Link href="/web" className="hover:text-[#18181B] transition-colors">Alvryx Co. Web</Link></li>
                <li><Link href="/research" className="hover:text-[#18181B] transition-colors">Alvryx DeepCore</Link></li>
                <li><Link href="/innovation" className="hover:text-[#18181B] transition-colors">Innovation</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">Recursos</h3>
              <ul className="space-y-2.5 text-[#52525B]">
                <li><Link href="/products" className="hover:text-[#18181B] transition-colors">Products</Link></li>
                <li><Link href="/resources" className="hover:text-[#18181B] transition-colors">Resources</Link></li>
                <li><Link href="/docs" className="hover:text-[#18181B] transition-colors">Documentación</Link></li>
                <li><Link href="/account" className="hover:text-[#18181B] transition-colors">Account / Profile</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">Legal</h3>
              <ul className="space-y-2.5 text-[#52525B]">
                <li><Link href="/privacy" className="hover:text-[#18181B] transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[#18181B] transition-colors">Terms of Service</Link></li>
                <li><Link href="/cookies" className="hover:text-[#18181B] transition-colors">Cookie Policy</Link></li>
                <li><Link href="/accessibility" className="hover:text-[#18181B] transition-colors">Accessibility</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#71717A]">
          <span>© {new Date().getFullYear()} ALVRYX. Todos los derechos reservados.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/accessibility" className="hover:text-[#18181B] transition-colors">WCAG 2.2 AA</Link>
            <Link href="/cookies" className="hover:text-[#18181B] transition-colors">Cookies</Link>
            <Link href="/login" className="hover:text-[#0070F3] transition-colors">Sign in ↗</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
