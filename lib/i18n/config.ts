export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const externalLinks = {
  booking: "https://calendar.app.google/rWAYct9MrdLeV1719",
  linkedin: "https://www.linkedin.com/company/129473987/",
  founderGithub: "https://github.com/Steve-Chemi",
  founderPhoto: "/steve-chemi.jpg",
  email: "contact@claridata.fr",
  presentationPdf: "/claridata-presentation.pdf",
};
