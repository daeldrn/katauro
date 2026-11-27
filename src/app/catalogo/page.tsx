import type { Metadata } from "next";
import Image from "next/image";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Catálogo de luminarias | Katauro",
  description: "Explora el catálogo Katauro: luminarias de techo, mesa, pie y pared, además de piezas decorativas.",
  alternates: { canonical: "/catalogo" },
  openGraph: { title: "Catálogo de luminarias | Katauro", description: "Explora diseños donde materia, luz y forma se encuentran.", url: "/catalogo", type: "website" },
};
export default function CatalogPage() { return <div className="mp-width mp-page mp-catalog-page"><header className="mp-page-heading mp-catalog-heading"><div><span className="mp-kicker">Nuestra colección</span><h1>Luminarias</h1></div><p>Explora diseños donde materia, luz y forma se encuentran para acompañar tus espacios.</p></header><CatalogClient /><section className="mp-catalog-spotlight"><div className="mp-spotlight-copy"><span className="mp-kicker">Experiencia interactiva</span><h2>Diseño para<br />cada espacio</h2><p>Descubre detalles y materiales de algunas de nuestras luminarias en modelos 3D.</p><p>Abre una ficha de producto para explorar el modelo y consultar con nuestro equipo.</p></div><div className="mp-spotlight-image"><Image src="/images/_DER3666.jpg.jpeg" alt="Luminaria decorativa Katauro encendida" fill sizes="(max-width: 800px) 100vw, 55vw" /></div></section></div>; }
