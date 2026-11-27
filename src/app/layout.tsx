import type { Metadata } from "next";
import "./globals.css";
import "./multipage.css";
import SiteShell from "@/components/SiteShell";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Katauro · Luminarias con diseño",
  applicationName: "Katauro",
  metadataBase: new URL(siteUrl),
  description:
    "Luminarias de diseño hechas en Cuba. Descubre piezas de fibras naturales, metal y vidrio, y encuentra la luz ideal para tu espacio.",
  openGraph: {
    title: "Katauro · Ideas con luz",
    description: "Diseño local, materiales nobles y luz para cada espacio.",
    type: "website",
    locale: "es_CU",
    siteName: "Katauro",
    images: [{ url: "/images/_DER3666.jpg.jpeg", alt: "Luminaria Katauro encendida en un espacio cálido" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Katauro · Ideas con luz",
    description: "Diseño local, materiales nobles y luz para cada espacio.",
    images: ["/images/_DER3666.jpg.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Katauro",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/Katauro.svg"),
  };

  return (
    <html lang="es">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
