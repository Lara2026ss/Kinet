import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { FlowField } from '@/components/home/FlowField';

export default function ShowcasePage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="showcase-page">
    <section className="showcase-intro"><span className="section-index">A—04 <span>DEMOSTRACIONES</span></span><h1>Probar una idea<br /><em>en movimiento.</em></h1><p>Interacciones que existen en este sitio y un paquete disponible cuyo alcance puede inspeccionarse. Cada demo describe lo que realmente hace.</p></section>
    <section className="showcase-field"><div><span className="section-index">01 · CAMPO VECTORIAL</span><h2>Una fuerza que responde al puntero.</h2><p>El fondo del inicio dibuja líneas procedurales en canvas y desplaza su campo cerca del puntero. Respeta la preferencia de movimiento reducido.</p><Link href="/" className="text-link">Ver en el inicio <ArrowUpRight size={15} /></Link></div><div className="showcase-canvas"><FlowField /></div></section>
    <section className="showcase-pretext"><span className="section-index">02 · PRETEXT</span><h2>Composición tipográfica experimental.</h2><p>Este componente explora la relación entre texto y forma. Las métricas de rendimiento no se han medido.</p><PretextEditorialEngine /></section>
    <section className="showcase-package"><span className="section-index">03 · COLD-GAS LAB</span><h2>Simulación conceptual empaquetada.</h2><p>El ZIP disponible contiene una aplicación Vite/Three.js. Su código marca explícitamente el empuje como hipotético. No se presenta como simulador validado ni como modelo orbital.</p><Link href="/products/cold-gas-lab" className="text-link">Leer la ficha y descargar <ArrowUpRight size={15} /></Link></section>
  </main><Footer /></div>;
}
