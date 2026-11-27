import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, House, Lightbulb, Leaf, Cube } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/SiteShell";
import { products } from "@/data/products";
import { articles } from "@/data/articles";
import ImmersiveHero from "@/components/ImmersiveHero";
import EditorialSequence from "@/components/EditorialSequence";
import ExperienceCarousel from "@/components/ExperienceCarousel";

const promises = [
  { icon: Leaf, title: "Diseño con alma", text: "Piezas con identidad propia" },
  { icon: Cube, title: "Materiales nobles", text: "Calidad que perdura" },
  { icon: House, title: "Para cada espacio", text: "Hogares, proyectos y negocios" },
  { icon: Lightbulb, title: "Acompañamiento", text: "Te ayudamos a elegir" },
];

export default function Home() {
  return <>
    <ImmersiveHero />

    <section className="mp-promises" aria-label="Lo que define a Katauro"><div className="mp-width mp-promises-grid">{promises.map(({ icon: Icon, title, text }) => <div className="mp-promise" key={title}><Icon size={30} weight="light" /><div><strong>{title}</strong><span>{text}</span></div></div>)}</div></section>

    <EditorialSequence />

    <section className="mp-section mp-width mp-home-collection"><Reveal className="mp-section-head"><div><span className="mp-kicker">Nuestras luminarias</span><h2>Piezas para cada ambiente</h2></div><Link href="/catalogo" className="mp-text-link">Ver todas las luminarias <ArrowRight size={18} /></Link></Reveal><div className="mp-featured-grid">{products.slice(0, 4).map((product, index) => <Reveal key={product.id} delay={index * 0.06}><Link href={`/catalogo?categoria=${encodeURIComponent(product.category)}`} className="mp-featured-card"><div className="mp-featured-image"><Image src={product.image} alt={product.alt} style={{ objectPosition: product.imagePosition }} fill sizes="(max-width: 700px) 80vw, 25vw" /><span><ArrowUpRight size={20} /></span></div><div className="mp-featured-copy"><span className="mp-card-kicker">{product.category}</span><h3>{product.name}</h3><span className="mp-product-subtitle">{product.material}</span></div></Link></Reveal>)}</div></section>

    <section className="mp-experience"><div className="mp-width mp-experience-grid"><Reveal className="mp-experience-copy"><span className="mp-kicker">Una luz para cada espacio</span><h2>Diseño que ilumina<br />tus historias.</h2><p>Explora formas, materiales y detalles de una colección pensada para acompañar tu manera de habitar.</p><Link className="mp-text-link" href="/equipo">Conoce nuestro estudio <ArrowUpRight size={18} /></Link></Reveal><ExperienceCarousel /></div></section>

    <section className="mp-section mp-width"><Reveal className="mp-section-head"><div><span className="mp-kicker">Ideas con luz</span><h2>Historias para inspirarte</h2></div><Link href="/blog" className="mp-text-link">Visitar el blog <ArrowRight size={18} /></Link></Reveal><div className="mp-home-articles">{articles.slice(0, 2).map((article, index) => <Reveal key={article.slug} delay={index * 0.08}><Link href={`/blog/${article.slug}`} className="mp-home-article"><div className="mp-home-article-image"><Image src={article.image} alt={article.alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div><span className="mp-card-kicker">{article.category} · {article.reading}</span><h3>{article.title}</h3><span className="mp-text-link">Leer artículo <ArrowUpRight size={17} /></span></Link></Reveal>)}</div></section>

  </>;
}

export const metadata: Metadata = {
  title: "Luminarias de diseño hechas en Cuba | Katauro",
  description: "Conoce Katauro y explora luminarias de fibras naturales, metal y vidrio diseñadas para acompañar tus espacios.",
  alternates: { canonical: "/" },
  openGraph: { title: "Luminarias de diseño hechas en Cuba | Katauro", description: "Conoce Katauro y explora luminarias para tus espacios.", url: "/", type: "website" },
};
