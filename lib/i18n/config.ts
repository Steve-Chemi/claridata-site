export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** External links — replace placeholders before production. */
export const externalLinks = {
  // TODO: remplacer par l'URL réelle de prise de rendez-vous Google Calendar
  booking: "https://calendar.app.google/REMPLACER-PAR-VOTRE-LIEN",
  // TODO: remplacer par l'URL réelle de la page LinkedIn CLARIDATA
  linkedin: "https://www.linkedin.com/company/claridata",
  email: "contact@claridata.fr",
  presentationPdf: "/claridata-presentation.pdf",
};
