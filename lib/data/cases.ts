import type { Locale } from "@/lib/i18n/config";
import type { PhotoName } from "@/components/Photo";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export interface CaseStudy {
  slug: string;
  photo: PhotoName;
  color: string;
  /** Point de cadrage de la photo. */
  p: string;
  sector: Localized;
  title: Localized;
  challenge: Localized;
  intervention: LocalizedList;
  result: Localized;
}

export const cases: CaseStudy[] = [
  {
    slug: "transformation-data-groupe-industriel",
    photo: "bras-robotise",
    color: "#22c8f5",
    p: "50% 45%",
    sector: { fr: "Industrie", en: "Manufacturing" },
    title: {
      fr: "Transformation Data d'un groupe industriel international",
      en: "Data transformation of an international industrial group",
    },
    challenge: {
      fr: "Fiabiliser les données dans le cadre de transformations majeures de systèmes CRM et ERP.",
      en: "Secure data reliability through major CRM and ERP system transformations.",
    },
    intervention: {
      fr: [
        "Cadrage",
        "Coordination",
        "Gouvernance",
        "Contrôle de qualité",
        "Accompagnement des migrations",
      ],
      en: [
        "Framing",
        "Coordination",
        "Governance",
        "Quality control",
        "Migration support",
      ],
    },
    result: {
      fr: "Données fiabilisées et gouvernance structurée sur des transformations critiques.",
      en: "Reliable data and structured governance across critical transformations.",
    },
  },
  {
    slug: "plateforme-data-ia",
    photo: "passerelles",
    color: "#8a55e8",
    p: "55% 35%",
    sector: { fr: "Plateforme Data", en: "Data platform" },
    title: {
      fr: "Structuration d'une plateforme Data & IA",
      en: "Building up a Data & AI platform",
    },
    challenge: {
      fr: "Créer une nouvelle plateforme Data et organiser son adoption.",
      en: "Create a new Data platform and organize its adoption.",
    },
    intervention: {
      fr: [
        "Migration",
        "Gouvernance",
        "Définition des rôles",
        "Refonte des reportings",
        "Conduite du changement",
      ],
      en: [
        "Migration",
        "Governance",
        "Role definition",
        "Reporting redesign",
        "Change management",
      ],
    },
    result: {
      fr: "Une nouvelle fondation Data permettant de structurer les usages analytiques et IA.",
      en: "A new Data foundation structuring analytics and AI usages.",
    },
  },
  {
    slug: "ia-service-client",
    photo: "service-client",
    color: "#e8318a",
    p: "55% 35%",
    sector: { fr: "Service client", en: "Customer service" },
    title: {
      fr: "IA appliquée au service client",
      en: "AI applied to customer service",
    },
    challenge: {
      fr: "Automatiser la qualification, l'orientation et la synthèse des interactions clients.",
      en: "Automate the qualification, routing and summarization of customer interactions.",
    },
    intervention: {
      fr: [
        "Cadrage métier",
        "Pilotage du projet",
        "Coordination des parties prenantes",
        "Accompagnement de l'adoption",
      ],
      en: [
        "Business framing",
        "Project leadership",
        "Stakeholder coordination",
        "Adoption support",
      ],
    },
    result: {
      fr: "Des usages IA intégrés à des processus opérationnels à fort enjeu.",
      en: "AI usages embedded into high-stakes operational processes.",
    },
  },
  {
    slug: "pilotage-predictif",
    photo: "train",
    color: "#f7941d",
    p: "45% 35%",
    sector: { fr: "Performance commerciale", en: "Sales performance" },
    title: {
      fr: "Pilotage prédictif de la performance",
      en: "Predictive performance management",
    },
    challenge: {
      fr: "Améliorer les décisions grâce à la prévision et au scoring.",
      en: "Improve decision-making with forecasting and scoring.",
    },
    intervention: {
      fr: [
        "Modèles de prévision",
        "Scoring",
        "Segmentation",
        "Pilotage commercial",
      ],
      en: [
        "Forecasting models",
        "Scoring",
        "Segmentation",
        "Sales performance steering",
      ],
    },
    result: {
      fr: "Des outils prédictifs intégrés au pilotage de la performance.",
      en: "Predictive tools embedded into performance management.",
    },
  },
];
