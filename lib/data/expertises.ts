import type { Locale } from "@/lib/i18n/config";
import type { PhotoName } from "@/components/Photo";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export interface Expertise {
  slug: string;
  /** Photo plein écran, et sa version recadrée pour les lignes illustrées. */
  photo: PhotoName;
  card: PhotoName;
  color: string;
  /** Cadrage horizontal de la photo sur mobile, en %. */
  m: number;
  /** Libellé court, pour les tuiles et la navigation. */
  short: Localized;
  title: Localized;
  tagline: Localized;
  services: LocalizedList;
}

export const expertises: Expertise[] = [
  {
    slug: "conseil-pilotage",
    photo: "duo-dossier",
    card: "duo-dossier-carte",
    color: "#22c8f5",
    m: 90,
    short: { fr: "Conseil & pilotage", en: "Advisory & leadership" },
    title: {
      fr: "Conseil & pilotage Data / IA",
      en: "Data / AI advisory & program leadership",
    },
    tagline: {
      fr: "Structurer la vision, prioriser les initiatives et piloter l'exécution.",
      en: "Structure the vision, prioritize initiatives and steer execution.",
    },
    services: {
      fr: [
        "Stratégie Data",
        "Stratégie IA",
        "Feuille de route",
        "Gouvernance de portefeuille",
        "Cadrage de programme",
        "Comités de pilotage",
        "Priorisation",
        "Suivi des coûts, délais et risques",
      ],
      en: [
        "Data strategy",
        "AI strategy",
        "Roadmap design",
        "Portfolio governance",
        "Program framing",
        "Steering committees",
        "Prioritization",
        "Cost, schedule and risk tracking",
      ],
    },
  },
  {
    slug: "amoa-data-ia",
    photo: "schema-tableau",
    card: "schema-tableau-carte",
    color: "#1e6ff2",
    m: 88,
    short: { fr: "AMOA Data & IA", en: "Business analysis" },
    title: {
      fr: "AMOA Data & IA",
      en: "Data & AI business analysis",
    },
    tagline: {
      fr: "Transformer les besoins métiers en solutions concrètes et opérationnelles.",
      en: "Turn business needs into concrete, operational solutions.",
    },
    services: {
      fr: [
        "Recueil des besoins",
        "Ateliers métiers",
        "Spécifications fonctionnelles",
        "Coordination IT / Data / métiers",
        "Recette",
        "UAT",
        "Accompagnement du déploiement",
      ],
      en: [
        "Requirements gathering",
        "Business workshops",
        "Functional specifications",
        "IT / Data / business coordination",
        "Acceptance testing",
        "UAT",
        "Deployment support",
      ],
    },
  },
  {
    slug: "gouvernance-qualite",
    photo: "laboratoire",
    card: "laboratoire-carte",
    color: "#8a55e8",
    m: 92,
    short: { fr: "Gouvernance & qualité", en: "Governance & quality" },
    title: {
      fr: "Gouvernance & qualité des données",
      en: "Data governance & quality",
    },
    tagline: {
      fr: "Créer les conditions de confiance nécessaires à la décision et à l'IA.",
      en: "Create the conditions of trust that decisions and AI require.",
    },
    services: {
      fr: [
        "Rôles et responsabilités",
        "Gouvernance",
        "Qualité des données",
        "Référentiels",
        "Règles de gestion",
        "Comités Data",
        "Acculturation",
      ],
      en: [
        "Roles and responsibilities",
        "Governance frameworks",
        "Data quality",
        "Master data & reference data",
        "Business rules",
        "Data committees",
        "Data literacy",
      ],
    },
  },
  {
    slug: "transformation-migration",
    photo: "serveurs",
    card: "serveurs-carte",
    color: "#8a55e8",
    m: 100,
    short: { fr: "Migration de systèmes", en: "System migration" },
    title: {
      fr: "Transformation & migration des systèmes",
      en: "System transformation & migration",
    },
    tagline: {
      fr: "Sécuriser les transformations de systèmes et la circulation des données.",
      en: "Secure system transformations and the flow of data.",
    },
    services: {
      fr: [
        "Migration CRM",
        "Migration ERP",
        "Intégration de données",
        "Contrôle de cohérence",
        "Qualité et complétude",
        "Refonte des processus Data",
      ],
      en: [
        "CRM migration",
        "ERP migration",
        "Data integration",
        "Consistency controls",
        "Quality and completeness",
        "Data process redesign",
      ],
    },
  },
  {
    slug: "bi-performance",
    photo: "tableau-de-bord",
    card: "tableau-de-bord-carte",
    color: "#e8318a",
    m: 84,
    short: { fr: "BI & performance", en: "BI & performance" },
    title: {
      fr: "BI & pilotage de la performance",
      en: "BI & performance management",
    },
    tagline: {
      fr: "Transformer les données en outils de pilotage réellement utilisés.",
      en: "Turn data into management tools that are genuinely used.",
    },
    services: {
      fr: [
        "Tableaux de bord",
        "Reporting CODIR",
        "Outils managers",
        "Outils opérationnels",
        "KPI",
        "Automatisation",
        "Refonte de dispositifs BI",
      ],
      en: [
        "Dashboards",
        "Executive reporting",
        "Manager tools",
        "Operational tools",
        "KPIs",
        "Automation",
        "BI landscape redesign",
      ],
    },
  },
  {
    slug: "ia-metiers",
    photo: "developpeur",
    card: "developpeur-carte",
    color: "#e8318a",
    m: 100,
    short: { fr: "IA appliquée", en: "Applied AI" },
    title: {
      fr: "IA appliquée aux métiers",
      en: "Applied AI for business",
    },
    tagline: {
      fr: "Identifier les cas d'usage pertinents et les transformer en solutions à valeur.",
      en: "Identify the right use cases and turn them into value-creating solutions.",
    },
    services: {
      fr: [
        "Prédiction",
        "Scoring",
        "Churn",
        "Pricing",
        "Automatisation",
        "Assistants IA",
        "Callbots",
        "Classification",
        "IA générative",
        "Cadrage de cas d'usage",
      ],
      en: [
        "Forecasting",
        "Scoring",
        "Churn prediction",
        "Pricing",
        "Automation",
        "AI assistants",
        "Callbots",
        "Classification",
        "Generative AI",
        "Use case framing",
      ],
    },
  },
  {
    slug: "conduite-changement",
    photo: "atelier-ecran",
    card: "atelier-ecran-carte",
    color: "#f7941d",
    m: 92,
    short: { fr: "Conduite du changement", en: "Change management" },
    title: {
      fr: "Conduite du changement & acculturation",
      en: "Change management & enablement",
    },
    tagline: {
      fr: "Faire adopter les nouveaux outils, usages et pratiques.",
      en: "Drive adoption of new tools, usages and practices.",
    },
    services: {
      fr: [
        "Formation",
        "Acculturation IA",
        "Accompagnement des équipes",
        "Conduite du changement",
        "Documentation",
        "Communication",
        "Montée en compétence",
      ],
      en: [
        "Training",
        "AI literacy",
        "Team coaching",
        "Change management",
        "Documentation",
        "Communication",
        "Upskilling",
      ],
    },
  },
];
