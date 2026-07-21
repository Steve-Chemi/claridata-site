import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getPosts } from "@/lib/posts";

const BASE = "https://claridata.fr";

function languageAlternates(path: string) {
  return {
    languages: {
      fr: `${BASE}/fr${path}`,
      en: `${BASE}/en${path}`,
      "x-default": `${BASE}/fr${path}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/expertises", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/realisations", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/technologies", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/insights", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/a-propos", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/mentions-legales", changeFrequency: "yearly" as const, priority: 0.2 },
    { path: "/politique-de-confidentialite", changeFrequency: "yearly" as const, priority: 0.2 },
    { path: "/cookies", changeFrequency: "yearly" as const, priority: 0.2 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const { path, changeFrequency, priority } of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency,
        priority,
        alternates: languageAlternates(path),
      });
    }
    for (const post of getPosts(locale)) {
      const path = `/insights/${post.slug}`;
      entries.push({
        url: `${BASE}/${locale}${path}`,
        lastModified: post.date ? new Date(post.date) : new Date(),
        changeFrequency: "yearly",
        priority: 0.65,
        alternates: languageAlternates(path),
      });
    }
  }

  return entries;
}
