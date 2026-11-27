import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

const publicRoutes = ["/", "/catalogo", "/equipo", "/blog", "/terminos", "/privacidad"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicRoutes.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((article) => ({ url: absoluteUrl(`/blog/${article.slug}`) })),
    ...products.map((product) => ({ url: absoluteUrl(`/catalogo/${product.id}`) })),
  ];
}
