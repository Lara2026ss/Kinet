import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div><Link href="/" aria-label="ALVRYX, inicio"><img src="/brand/alvryx-logo-horizontal.svg" alt="ALVRYX" width="128" height="32" /></Link><p>Ingeniería de software, diseño de producto e investigación aplicada.</p></div>
        <div className="footer-links">
          <div><strong>Explorar</strong><Link href="/products">Productos</Link><Link href="/projects">Laboratorio</Link><Link href="/showcase">Showcase</Link></div>
          <div><strong>Recursos</strong><Link href="/docs">Documentación</Link><Link href="/changelog">Changelog</Link><Link href="/downloads">Descargas</Link></div>
          <div><strong>Estudio</strong><Link href="/about">Acerca de</Link><Link href="/contact">Contacto</Link><Link href="/support">Soporte</Link></div>
          <div><strong>Legal</strong><Link href="/privacy">Privacidad</Link><Link href="/terms">Términos</Link></div>
        </div>
      </div>
      <div className="footer-meta"><span>© {new Date().getFullYear()} ALVRYX</span><span>HECHO CON CURIOSIDAD Y MÉTODO</span><Link href="/brand">Identidad de marca ↗</Link></div>
    </footer>
  );
}
