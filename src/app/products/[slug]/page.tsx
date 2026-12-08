'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { PretextEditorialEngine } from '@/components/interaction/PretextEditorialEngine';
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, ExternalLink } from 'lucide-react';

const statusLabels: Record<string, string> = {
  Available: 'Paquete incluido', Beta: 'Beta', Experimental: 'Experimental',
  'In Development': 'En desarrollo', Unverified: 'No verificado',
};

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const product = PRODUCTS_CATALOG.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  async function copyHash() {
    if (!product?.sha256) return;
    await navigator.clipboard.writeText(product.sha256);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return <div className="site-shell"><Navbar />
    <main id="main-content" className="product-detail-page">
      {!product ? <section className="product-detail-empty"><span className="section-index">CATÁLOGO · ALVRYX</span><h1>No encontramos<br /><em>esta ficha.</em></h1><Link className="text-link" href="/products"><ArrowLeft size={15} /> Volver al catálogo</Link></section> : <>
        <nav className="product-breadcrumb" aria-label="Migas de pan"><Link href="/">Inicio</Link><span>/</span><Link href="/products">Productos</Link><span>/</span><span aria-current="page">{product.title}</span></nav>
        <header className="product-detail-heading">
          <div className="section-index">{product.category.toUpperCase()} <i>·</i> {statusLabels[product.status] ?? product.status}</div>
          <h1>{product.title}</h1>
          <p className="product-detail-tagline">{product.tagline}</p>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-detail-actions">
            {product.downloadAvailable && <a className="product-primary-action" href={`/api/download/${product.slug}`}><Download size={15} /> Descargar ZIP <span>{product.sizeFormatted}</span></a>}
            {product.externalUrl && <a className="product-secondary-action" href={product.externalUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Abrir dominio listado</a>}
            {product.docSlug && <Link className="product-secondary-action" href={`/docs/${product.docSlug}`}>Leer documentación <ArrowUpRight size={15} /></Link>}
          </div>
          {product.downloadStateNotice && <p className="product-state-note">{product.downloadStateNotice}</p>}
        </header>

        <section className="product-evidence" aria-label="Ficha técnica">
          <div className="section-index">ESTADO Y EVIDENCIA</div>
          <dl>{product.highlights.map((item, index) => <div key={`${item.label}-${index}`}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          <div className="product-evidence-note"><span>FUENTE DE LA FICHA</span><p>Los datos de esta página se limitan al código y a los archivos inspeccionados en este repositorio. Un estado de catálogo no garantiza disponibilidad del servicio.</p></div>
        </section>

        {product.sha256 && <section className="product-hash"><div><span className="section-index">HUELLA DEL ZIP DISPONIBLE</span><p>SHA-256 del archivo incluido en este repositorio. El hash permite comparar bytes; por sí solo no autentica al editor ni certifica seguridad.</p></div><code>{product.sha256}</code><button type="button" onClick={copyHash} aria-label="Copiar hash SHA-256">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copiado' : 'Copiar'}</button></section>}

        <section className="product-detail-columns">
          <div><span className="section-index">QUÉ INCLUYE</span><ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
          <div><span className="section-index">TECNOLOGÍA / REQUISITOS</span><div className="product-tags">{product.techStack.length ? product.techStack.map((item) => <span key={item}>{item}</span>) : <p>La implementación y los requisitos no se han verificado.</p>}</div>{product.requirements.length > 0 && <ul>{product.requirements.map((item) => <li key={item}>{item}</li>)}</ul>}</div>
        </section>
        {product.slug === 'pretext' && <section className="product-pretext"><span className="section-index">PROTOTIPO EN ESTE SITIO</span><h2>Composición<br /><em>en movimiento.</em></h2><p>Experimento interactivo incluido en el sitio. No se han publicado mediciones de rendimiento.</p><PretextEditorialEngine /></section>}
        <footer className="product-detail-footer"><Link className="text-link" href="/products"><ArrowLeft size={15} /> Todos los productos</Link><Link className="text-link" href="/contact">Corregir o consultar esta ficha <ArrowUpRight size={15} /></Link></footer>
      </>}
    </main><Footer /></div>;
}
