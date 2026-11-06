import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const areas = [
  { key: '01', title: 'Software', body: 'Aplicaciones y herramientas con documentación técnica y estado de distribución explícito.', href: '/products' },
  { key: '02', title: 'Experimentos', body: 'Prototipos que exploran modelos, geometría, interacción y composición.', href: '/projects' },
  { key: '03', title: 'Interfaces', body: 'Experiencias web que ponen en primer plano la legibilidad, el comportamiento y la respuesta.', href: '/showcase' },
  { key: '04', title: 'Conocimiento', body: 'Guías y referencias para entender cómo se construyen y operan los sistemas.', href: '/docs' },
];

export default function AboutPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="about-page">
    <div className="about-overline">ALVRYX / ESTUDIO Y PRÁCTICA</div>
    <section className="about-opening"><p className="eyebrow"><i /> Curiosidad que se convierte en herramientas</p><h1>Entender el<br /><em>sistema entero.</em></h1><div><p>ALVRYX reúne software, experimentos y herramientas digitales. La práctica combina investigación, ingeniería y diseño para transformar preguntas en sistemas que se pueden explorar.</p><span>SOFTWARE · EXPERIMENTOS · INTERFACES</span></div></section>
    <section className="about-practice"><div className="section-index">B—01 <span>ÁREAS DE TRABAJO</span></div><div className="about-areas">{areas.map((area) => <Link href={area.href} className="about-area" key={area.key}><span>{area.key}</span><h2>{area.title}</h2><p>{area.body}</p><ArrowUpRight size={17} /></Link>)}</div></section>
    <section className="about-note"><div className="section-index">B—02 <span>UN PRINCIPIO DE TRABAJO</span></div><blockquote>“Lo que no se puede explicar, todavía no está terminado.”</blockquote><p>Por eso las páginas de productos distinguen estados, la documentación acompaña a los sistemas y los experimentos conservan su carácter de exploración.</p><Link href="/contact" className="text-link">Iniciar una conversación <ArrowUpRight size={15} /></Link></section>
  </main><Footer /></div>;
}
