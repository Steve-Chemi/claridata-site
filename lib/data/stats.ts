import type { Locale } from "@/lib/i18n/config";

export interface Stat {
  value: number;
  suffix: string;
  label: Record<Locale, string>;
}

export const stats: Stat[] = [
  {
    value: 7,
    suffix: "+",
    label: {
      fr: "ans de Data & IA",
      en: "years in Data & AI",
    },
  },
  {
    value: 17,
    suffix: "",
    label: {
      fr: "applications métier livrées",
      en: "business applications delivered",
    },
  },
  {
    value: 2,
    suffix: "",
    label: {
      fr: "migrations majeures",
      en: "major migrations",
    },
  },
  {
    value: 10,
    suffix: "+",
    label: {
      fr: "projets IA pilotés",
      en: "AI projects steered",
    },
  },
  {
    value: 10,
    suffix: "",
    label: {
      fr: "collaborateurs encadrés",
      en: "team members managed",
    },
  },
  {
    value: 5,
    suffix: "",
    label: {
      fr: "secteurs couverts",
      en: "industries covered",
    },
  },
];
