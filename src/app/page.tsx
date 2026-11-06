import Link from 'next/link';
import { ArrowDown, MoveUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FlowField } from '@/components/home/FlowField';
import { PRODUCTS_CATALOG, PROJECTS_CATALOG } from '@/data/ecosystemData';

const routes = [
  { href: '/products', label: 'Productos' }, { href: '/projects', label: 'Laboratorio' },
  { href: '/showcase', label: 'Showcase' }, { href: '/docs', label: 'Documentación' },
];

export default function HomePage() {
  const products = PRODUCTS_CATALOG.slice(0, 4);
  const projects = PROJECTS_CATALOG.slice(0, 3);

  return (
    <div className="site-shell">
      <Navbar />
      <main id="main-content">
        <section className="hero-field" aria-labelledby="hero-title">
          <FlowField />
          <div className="hero-topline"><span>ESTUDIO DE INGENIERÍA INDEPENDIENTE</span><span>MX · DISPONIBLE EN LÍNEA</span></div>
          <div className="hero-copy">
            <p className="eyebrow"><i /> Tecnología construida con intención</p>
            <h1 id="hero-title">Hacemos que<br /><em>lo complejo</em> funcione.</h1>
            <div className="hero-bottom">
              <p>ALVRYX diseña y desarrolla software, herramientas y experimentos digitales. Cada proyecto parte de una pregunta concreta y se convierte en algo que puedes explorar.</p>
              <a className="round-link" href="#sistemas" aria-label="Explorar sistemas"><ArrowDown size={18} /></a>
            </div>
          </div>
          <div className="hero-caption"><span>01 / SISTEMAS EN MOVIMIENTO</span><span>DESPLÁZATE PARA EXPLORAR&nbsp; ↓</span></div>
        </section>

        <section className="intro-section section-pad" id="sistemas">
          <div className="section-index">A—01 <span>EL ESTUDIO</span></div>
          <div className="intro-layout">
            <h2>Del primer<br />principio al<br /><span>producto real.</span></h2>
            <div className="intro-note"><span className="note-rule" /><p>Un estudio independiente que reúne ingeniería de software, diseño de producto e investigación aplicada. Construimos herramientas que se entienden al usarlas.</p><Link href="/about" className="text-link">Conoce ALVRYX <MoveUpRight size={15} /></Link></div>
          </div>
          <div className="index-line"><span>SOFTWARE</span><span>PRODUCTO</span><span>INVESTIGACIÓN</span><span>DISEÑO</span></div>
        </section>

        <section className="products-section section-pad" aria-labelledby="products-title">
          <div className="section-heading"><div><div className="section-index">A—02 <span>EL ECOSISTEMA</span></div><h2 id="products-title">Sistemas que<br /><span>resuelven.</span></h2></div><Link href="/products" className="text-link">Ver todos los productos <MoveUpRight size={15} /></Link></div>
          <div className="product-ledger">
            {products.map((product, index) => <Link className="product-row" href={`/products/${product.slug}`} key={product.id}>
              <span className="product-number">0{index + 1}</span><span className="product-name">{product.title}</span><span className="product-description">{product.tagline}</span><span className="product-status">{product.status}</span><MoveUpRight className="product-arrow" size={17} />
            </Link>)}
          </div>
          <div className="product-footnote"><span>UNA SELECCIÓN DEL CATÁLOGO ACTUAL</span><span>EXPLORA LAS FICHAS PARA CONOCER EL ESTADO DE CADA PROYECTO</span></div>
        </section>

        <section className="lab-section section-pad">
          <div className="lab-visual" aria-hidden="true"><div className="lab-aperture"><div /><div /><div /></div><span className="lab-coordinate">19° 25′ N<br />99° 08′ W</span><span className="lab-visual-label">FIG. 01 — CAMPO DE PRUEBAS</span></div>
          <div className="lab-copy"><div className="section-index">A—03 <span>EL LABORATORIO</span></div><h2>Las ideas<br />también se<br /><em>ponen a prueba.</em></h2><p>Prototipos, sistemas visuales y experimentos de ingeniería documentados como trabajo en curso. Explora el método y el resultado de cada proyecto.</p><Link href="/projects" className="text-link">Entrar al laboratorio <MoveUpRight size={15} /></Link><div className="project-list">{projects.map((project) => <Link key={project.id} href={`/projects/${project.slug}`}><span>{project.title}</span><span>{project.status}</span><MoveUpRight size={14} /></Link>)}</div></div>
        </section>

        <section className="mcp-section section-pad">
          <div className="section-index">A—04 <span>PROTOCOLO · AGENTES · HERRAMIENTAS</span></div>
          <div className="mcp-grid"><h2>Una interfaz<br />para que el<br /><span>software converse.</span></h2><div><p>El catálogo incluye ALVRYX MCP Suite, pero su implementación no está en este repositorio. La ficha documental identifica qué falta verificar antes de describir capacidades o instalación.</p><Link href="/products/mcp" className="text-link">Revisar estado de MCP Suite <MoveUpRight size={15} /></Link></div></div>
          <div className="protocol-line"><span>MODEL CONTEXT PROTOCOL</span><span>ALVRYX / INTERFACES</span><span>DOCUMENTACIÓN ABIERTA</span></div>
        </section>

        <section className="docs-section section-pad">
          <div className="docs-orbit" aria-hidden="true"><span>NOTAS DE CAMPO</span><span>ESPECIFICACIONES</span><span>GUÍAS</span><i /></div>
          <div className="docs-copy"><div className="section-index">A—05 <span>CONOCIMIENTO COMPARTIDO</span></div><h2>Hecho para<br />ser <em>entendido.</em></h2><p>Guías, especificaciones y referencias de los sistemas ALVRYX en un único lugar.</p><Link href="/docs" className="text-link">Abrir documentación <MoveUpRight size={15} /></Link></div>
        </section>

        <section className="contact-band section-pad"><div className="section-index">A—06 <span>EL SIGUIENTE PASO</span></div><div><h2>¿Qué podemos<br /><span>resolver juntos?</span></h2><Link href="/contact" className="contact-link">Cuéntanos sobre tu proyecto <MoveUpRight size={18} /></Link></div></section>
        <nav className="route-index" aria-label="Explorar ALVRYX">{routes.map((route, i) => <Link href={route.href} key={route.href}><span>0{i + 1}</span>{route.label}<MoveUpRight size={14} /></Link>)}</nav>
      </main>
      <Footer />
    </div>
  );
}
