import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';

export default function ProductsPage() {
  return <div className="site-shell"><Navbar /><main id="main-content" className="catalog-page">
    <div className="catalog-overline">ALVRYX / ÍNDICE DE PRODUCTOS <span>{String(PRODUCTS_CATALOG.length).padStart(2, '0')} REGISTROS</span></div>
    <header className="catalog-heading"><h1>Software para<br /><em>problemas reales.</em></h1><p>Explora los sistemas que figuran en el catálogo. La ficha de cada producto indica su estado y los recursos disponibles.</p></header>
    <div className="catalog-note"><span>ESTADO DEL CATÁLOGO</span><p>Los estados y versiones se muestran tal como aparecen en los datos del sitio. Comprueba la disponibilidad de cada descarga y sus requisitos antes de instalar.</p><Link href="/downloads">Centro de descargas ↗</Link></div>
    <section className="catalog-ledger" aria-label="Catálogo de productos">{PRODUCTS_CATALOG.map((product, index) => <article className="catalog-product" key={product.id}><div className="catalog-product-index">{String(index + 1).padStart(2, '0')}</div><div className="catalog-product-main"><div className="catalog-product-type">{product.category} <i>·</i> {product.status}</div><h2><Link href={`/products/${product.slug}`}>{product.title}</Link></h2><p>{product.tagline}</p></div><div className="catalog-product-meta"><span>VERSIÓN</span><strong>{product.version}</strong><span>{product.compatibility}</span></div><Link className="catalog-product-arrow" href={`/products/${product.slug}`} aria-label={`Abrir ficha de ${product.title}`}><ArrowUpRight size={19} /></Link></article>)}</section>
    <div className="catalog-bottom"><span>ALVRYX / PRODUCT SYSTEMS</span><span>FICHAS TÉCNICAS · ESTADOS · DESCARGAS</span></div>
  </main><Footer /></div>;
}
