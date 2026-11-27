export const siteUrl = "https://katauro.com";
export const canonicalUrl = process.env.QR_CANONICAL_URL ?? `${siteUrl}/qr/`;
export const socialImageUrl = `${siteUrl}/qr/social-card.png`;

export const seoTitle = "Katauro Luminarias | Tiendas y catálogo en La Habana";
export const seoDescription =
  "Descubre luminarias Katauro, consulta el catálogo y encuentra nuestras tiendas en Playa y Centro Habana, La Habana.";

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Katauro Luminarias",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/qr/logo.png`,
  sameAs: [
    "https://www.instagram.com/katauroluminarias/",
    "https://www.facebook.com/p/Katauro-Luminarias-100064229641413"
  ]
};
