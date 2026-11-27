import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) return { title: "Pieza no encontrada | Katauro", robots: { index: false, follow: false } };
  const url = absoluteUrl(`/catalogo/${product.id}`);
  const title = `${product.name} | Luminarias Katauro`;
  return {
    title,
    description: product.description,
    alternates: { canonical: url },
    openGraph: { title, description: product.description, url, type: "website", images: [{ url: product.image, alt: product.alt }] },
    twitter: { card: "summary_large_image", title, description: product.description, images: [product.image] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();

  const contactMessage = encodeURIComponent(`Hola, quisiera consultar sobre ${product.name}.`);
  const productUrl = absoluteUrl(`/catalogo/${product.id}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: absoluteUrl(product.image),
    description: product.description,
    category: product.category,
    brand: { "@type": "Brand", name: "Katauro" },
    url: productUrl,
  };

  return (
    <main className="mp-width mp-page mp-product-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Link href="/catalogo" className="mp-back"><ArrowLeft size={18} /> Volver al catálogo</Link>
      <article className="mp-product-detail-grid">
        <div className="mp-product-detail-image">
          <Image src={product.image} alt={product.alt} style={{ objectPosition: product.imagePosition }} fill priority sizes="(max-width: 800px) 100vw, 55vw" />
        </div>
        <div className="mp-product-detail-copy">
          <span className="mp-kicker">{product.category} · {product.material}</span>
          <h1>{product.name}</h1>
          <p className="mp-product-detail-description">{product.description}</p>
          <ul>{product.details.map((detail) => <li key={detail}><Check size={17} />{detail}</li>)}</ul>
          <p className="mp-product-detail-note">Consulta disponibilidad, medidas, acabados y precio con nuestro equipo.</p>
          <a className="mp-button" href={`https://wa.me/5353789828?text=${contactMessage}`} target="_blank" rel="noreferrer">
            Consultar esta pieza <ArrowUpRight size={17} />
          </a>
          <Link className="mp-text-link mp-product-catalog-link" href="/catalogo">Seguir explorando la colección <ArrowUpRight size={17} /></Link>
        </div>
      </article>
    </main>
  );
}
