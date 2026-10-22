import type { MetadataRoute } from "next";
import { itemSlugs } from "@/content/items";
import { site } from "@/content/site";

// Fixed date: Cache Components prerendering doesn't allow `new Date()` here.
const UPDATED = "2026-10-22";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: UPDATED, priority: 1 },
    ...itemSlugs.map((slug) => ({ url: `${site.url}/${slug}`, lastModified: UPDATED, priority: 0.8 })),
    { url: `${site.url}/privacy-policy`, lastModified: UPDATED, priority: 0.2 },
  ];
}
