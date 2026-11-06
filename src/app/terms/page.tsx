import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function TermsPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="legal-page">
    <div className="section-index">ALVRYX / USO DEL SOFTWARE</div>
    <h1>Términos de uso<br /><em>en preparación.</em></h1>
    <div className="legal-status"><span>BORRADOR INFORMATIVO · NO ES UN ACUERDO FINAL</span><p>Las condiciones deben revisarse cuando se confirmen el operador legal, la distribución de cada producto y las reglas comerciales que realmente se aplican.</p></div>
    <div className="legal-content"><section><span>01</span><div><h2>Identidad y jurisdicción</h2><p>La razón social, domicilio, representante, jurisdicción y ley aplicable no están confirmados en la información revisada. No deben inferirse a partir del nombre ALVRYX o del dominio del sitio.</p></div></section>
      <section><span>02</span><div><h2>Licencias y disponibilidad</h2><p>Las condiciones de uso, modificación, redistribución, soporte y garantías se deben definir por producto y cotejar con sus licencias, archivos descargables y dependencias de terceros. Los estados que muestra el catálogo no constituyen por sí solos una licencia ni una promesa de disponibilidad.</p><Link href="/downloads" className="text-link">Consultar descargas <ArrowUpRight size={15} /></Link></div></section>
      <section><span>03</span><div><h2>APIs y cuentas</h2><p>El alcance, límites, seguridad, persistencia y disponibilidad de APIs y cuentas requieren validación técnica y comercial antes de establecer condiciones exigibles. Los términos no deben prometer servicios que el código o la infraestructura no presten.</p></div></section>
      <section><span>04</span><div><h2>Revisión requerida</h2><p>La versión definitiva requiere confirmación del propietario y revisión profesional en las jurisdicciones aplicables. Consulta también <Link href="/privacy" className="inline-link">el estado del aviso de privacidad</Link>.</p><Link href="/contact" className="text-link">Contactar al equipo <ArrowUpRight size={15} /></Link></div></section>
    </div><div className="legal-footnote">Versión informativa · 6 de noviembre de 2026 · Pendiente de revisión profesional.</div>
  </main><Footer /></div>;
}
