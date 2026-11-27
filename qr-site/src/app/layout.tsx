import type { Metadata } from "next";
import localFont from "next/font/local";
import { canonicalUrl, organization, seoDescription, seoTitle, siteUrl, socialImageUrl } from "./seo";
import "./styles.css";

const avenir = localFont({
  src: [
    { path: "../fonts/AvenirNextLTPro-Regular_3.otf", weight: "400", style: "normal" },
    { path: "../fonts/AvenirNextLTPro-It_2.otf", weight: "400", style: "italic" },
    { path: "../fonts/AvenirNextLTPro-Bold_2.otf", weight: "700", style: "normal" }
  ],
  variable: "--font-avenir",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seoTitle,
  description: seoDescription,
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_CU",
    siteName: "Katauro Luminarias",
    title: seoTitle,
    description: seoDescription,
    url: canonicalUrl,
    images: [{ url: socialImageUrl, width: 1200, height: 630, type: "image/png", alt: "Luminarias Katauro y tiendas en La Habana" }]
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [{ url: socialImageUrl, alt: "Luminarias Katauro y tiendas en La Habana" }]
  },
  icons: {
    icon: [
      { url: "/qr/favicon.svg", type: "image/svg+xml" },
      { url: "/qr/favicon-32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [{ url: "/qr/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={avenir.variable}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
    {children}
  </body></html>;
}
