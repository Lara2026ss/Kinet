import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="legal-page">
    <div className="section-index">ALVRYX / TRANSPARENCIA</div>
    <h1>Aviso de privacidad<br /><em>en preparación.</em></h1>
    <div className="legal-status"><span>DOCUMENTO INFORMATIVO · PENDIENTE DE REVISIÓN</span><p>Esta página no es un aviso legal final. Faltan datos del operador y una revisión completa de los tratamientos y obligaciones aplicables.</p></div>
    <div className="legal-content"><section><span>01</span><div><h2>Lo que falta por confirmar</h2><p>Antes de publicar un aviso definitivo, ALVRYX debe identificar al operador legal, domicilio y contacto de privacidad; las jurisdicciones aplicables; los proveedores y transferencias; los plazos de retención; y los medios para ejercer derechos.</p></div></section>
      <section><span>02</span><div><h2>Estado técnico observado</h2><p>El código de autenticación auditado utiliza almacenamiento en memoria del proceso para cuentas, sesiones y tokens de recuperación. Los flujos de registro, inicio de sesión, cierre y recuperación deben verificarse en el servicio publicado y documentarse con sus límites reales. El proyecto Firebase accesible no aparece integrado en los handlers de autenticación revisados.</p></div></section>
      <section><span>03</span><div><h2>Revisión requerida</h2><p>El alcance de registros técnicos, datos de formularios, cookies, analítica, retención y eliminación debe confirmarse con el comportamiento de producción. Esta página no afirma que exista una política de “cero telemetría”.</p><Link href="/contact" className="text-link">Contactar al equipo <ArrowUpRight size={15} /></Link></div></section>
    </div><div className="legal-footnote">Versión informativa · 6 de noviembre de 2026 · No sustituye una revisión legal.</div>
  </main><Footer /></div>;
}
