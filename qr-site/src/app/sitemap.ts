import type { MetadataRoute } from "next";
import { canonicalUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: canonicalUrl }];
}
