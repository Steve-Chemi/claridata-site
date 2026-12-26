import type { Metadata } from "next";
import type { Locale } from "./i18n/config";

export const SITE_URL = "https://claridata.fr";
export const SITE_NAME = "CLARIDATA";
export const DEFAULT_OG_IMAGE = "/claridata-partage.png";

export function absoluteUrl(locale: Locale, path: string = ""): string {
  return `${SITE_URL}/${locale}${path}`;
}

/**
 * Construit un objet Metadata complet et cohérent pour une page :
 * canonical + hreflang corrects pour CE chemin précis (et non la racine),
 * Open Graph et Twitter Card. À utiliser dans chaque generateMetadata().
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  image = DEFAULT_OG_IMAGE,
  publishedTime,
  authors,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  authors?: string[];
}): Metadata {
  const url = absoluteUrl(locale, path);
  const ogLocale = locale === "fr" ? "fr_FR" : "en_US";

  const openGraph: Metadata["openGraph"] =
    type === "article"
      ? {
          title,
          description,
          url,
          siteName: SITE_NAME,
          type: "article",
          locale: ogLocale,
          images: [{ url: image }],
          publishedTime,
          authors,
        }
      : {
          title,
          description,
          url,
          siteName: SITE_NAME,
          type: "website",
          locale: ogLocale,
          images: [{ url: image }],
        };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: absoluteUrl("fr", path),
        en: absoluteUrl("en", path),
        "x-default": absoluteUrl("fr", path),
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Fil d'Ariane structuré, à faire correspondre au composant Breadcrumbs visible. */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function organizationJsonLd({
  description,
  linkedin,
}: {
  description: string;
  linkedin: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/claridata-logo.png`,
    image: `${SITE_URL}/claridata-logo.png`,
    email: "contact@claridata.fr",
    description,
    sameAs: [linkedin],
    founder: {
      "@type": "Person",
      name: "Steve Chemi",
      jobTitle: "Consultant Data & IA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@claridata.fr",
      contactType: "customer service",
      areaServed: "FR",
      availableLanguage: ["French", "English"],
    },
    areaServed: "FR",
    knowsAbout: [
      "Data strategy",
      "AI strategy",
      "Data governance",
      "Business Intelligence",
      "Data migration",
      "Applied AI",
      "Microsoft Fabric",
    ],
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      locale === "fr"
        ? "Conseil et pilotage de la décision par la donnée."
        : "Advisory and decision leadership, powered by data.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: locale === "fr" ? "fr-FR" : "en-US",
  };
}

export function personJsonLd(
  locale: Locale,
  { linkedin, github, image }: { linkedin: string; github?: string; image?: string }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Steve Chemi",
    alternateName: "Steve Chemi Ngoulou",
    jobTitle:
      locale === "fr"
        ? "Consultant Data & IA, fondateur de CLARIDATA"
        : "Data & AI Consultant, founder of CLARIDATA",
    worksFor: { "@id": `${SITE_URL}/#organization` },
    url: absoluteUrl(locale, "/a-propos"),
    image: image ? `${SITE_URL}${image}` : undefined,
    sameAs: [linkedin, github].filter(Boolean),
    knowsAbout: [
      "Data governance",
      "Business Intelligence",
      "Applied AI",
      "Program management",
      "Data migration",
    ],
  };
}

export function blogPostingJsonLd({
  locale,
  slug,
  title,
  description,
  datePublished,
  author,
  image,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  author: string;
  image?: string;
}) {
  const url = absoluteUrl(locale, `/insights/${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    inLanguage: locale === "fr" ? "fr-FR" : "en-US",
    image: image ? `${SITE_URL}${image}` : `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    author: { "@type": "Person", name: author, url: absoluteUrl(locale, "/a-propos") },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** Chaque expertise présentée comme un Service — utile pour les requêtes "conseil Data", "AMOA Data", etc. */
export function servicesJsonLd(
  locale: Locale,
  expertises: { title: string; description: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: expertises.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: e.title,
        description: e.description,
        url: e.url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "FR",
      },
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
