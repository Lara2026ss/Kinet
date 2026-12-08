import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="not-found-page"><span className="section-index">ALVRYX / 404</span><h1>Esta ruta<br /><em>no existe.</em></h1><p>Revisa la dirección o vuelve a una sección disponible del sitio.</p><div className="not-found-links"><Link href="/"><ArrowLeft size={15} /> Inicio</Link><Link href="/products">Productos <ArrowUpRight size={15} /></Link><Link href="/docs">Documentación <ArrowUpRight size={15} /></Link></div></main><Footer /></div>;
}
