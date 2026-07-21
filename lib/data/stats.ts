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
      fr: "ans d'expérience Data & IA",
      en: "years of Data & AI experience",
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
      fr: "migrations majeures de systèmes d'entreprise",
      en: "major enterprise system migrations",
    },
  },
  {
    value: 10,
    suffix: "+",
    label: {
      fr: "projets IA pilotés sur un périmètre",
      en: "AI projects steered on a single scope",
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
      fr: "secteurs d'activité couverts",
      en: "industries covered",
    },
  },
];
