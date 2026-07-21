import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getPosts } from "@/lib/posts";

const BASE = "https://claridata.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/expertises",
    "/realisations",
    "/technologies",
    "/insights",
    "/contact",
    "/a-propos",
    "/mentions-legales",
    "/politique-de-confidentialite",
    "/cookies",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: p === "" ? "weekly" : "monthly",
        priority: p === "" ? 1 : p === "/insights" ? 0.8 : 0.7,
      });
    }
    for (const post of getPosts(locale)) {
      entries.push({
        url: `${BASE}/${locale}/insights/${post.slug}`,
        lastModified: post.date ? new Date(post.date) : new Date(),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
