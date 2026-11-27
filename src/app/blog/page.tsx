import type { Metadata } from "next";
import BlogClient from "@/components/BlogClient";

export const metadata: Metadata = {
  title: "Ideas con luz | Blog Katauro",
  description: "Guías e ideas sobre iluminación, materiales y cómo elegir luminarias para cada espacio.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Ideas con luz | Blog Katauro", description: "Guías e ideas sobre iluminación y materiales.", url: "/blog", type: "website" },
};
export default function BlogPage() { return <div className="mp-width mp-page"><header className="mp-page-heading"><span className="mp-kicker">El blog / Ideas con luz</span><h1>Una nueva forma<br /><em>de mirar la luz.</em></h1><p>Ideas, materiales y pequeñas guías para transformar tus espacios.</p></header><BlogClient /></div>; }
