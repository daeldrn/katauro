import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import ScrollPhoto from "@/components/ScrollPhoto";
import { absoluteUrl } from "@/lib/site";

const monthNumbers: Record<string, string> = {
  enero: "01", febrero: "02", marzo: "03", abril: "04", mayo: "05", junio: "06",
  julio: "07", agosto: "08", septiembre: "09", octubre: "10", noviembre: "11", diciembre: "12",
};
function articleDateIso(date: string) {
  const match = date.trim().toLocaleLowerCase("es").match(/^(\d{1,2})\s+(\p{L}+)\s+(\d{4})$/u);
  if (!match || !monthNumbers[match[2]]) return undefined;
  return `${match[3]}-${monthNumbers[match[2]]}-${match[1].padStart(2, "0")}`;
}

export function generateStaticParams() { return articles.map(article => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) return { title: "Artículo no encontrado | Katauro", robots: { index: false, follow: false } };
  const url = absoluteUrl(`/blog/${article.slug}`);
  return {
    title: `${article.title} | Blog Katauro`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: { title: `${article.title} | Blog Katauro`, description: article.excerpt, url, type: "article", images: [{ url: article.image, alt: article.alt }] },
    twitter: { card: "summary_large_image", title: `${article.title} | Blog Katauro`, description: article.excerpt, images: [article.image] },
  };
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  const related = articles.filter(item => item.slug !== slug).slice(0, 2);
  const published = articleDateIso(article.date);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.image),
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    publisher: { "@type": "Organization", name: "Katauro", url: absoluteUrl("/") },
    ...(published ? { datePublished: published } : {}),
  };

  return <article className="mp-article-page mp-width">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <Link href="/blog" className="mp-back"><ArrowLeft size={18} /> Volver al blog</Link>
    <header className="mp-article-header"><span className="mp-kicker">{article.category} / {article.reading}</span><h1>{article.title}</h1><p>{article.excerpt}</p>{published ? <time className="mp-article-date" dateTime={published}>{article.date}</time> : <span className="mp-article-date">{article.date}</span>}</header>
    <ScrollPhoto className="mp-article-hero" src={article.image} alt={article.alt} priority sizes="(max-width: 900px) 100vw, 85vw" />
    <div className="mp-article-body">{article.sections.map((section, index) => <section key={section.heading}><span className="mp-kicker">0{index + 1}</span><div><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></section>)}</div>
    <div className="mp-article-next"><span className="mp-kicker">Sigue explorando</span><div>{related.map(item => <Link href={`/blog/${item.slug}`} key={item.slug}><span>{item.category}</span><strong>{item.title}</strong><ArrowUpRight size={20} /></Link>)}</div></div>
  </article>;
}
