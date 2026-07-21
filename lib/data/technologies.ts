import type { Locale } from "@/lib/i18n/config";

type Localized = Record<Locale, string>;

export interface Technology {
  name: string;
  context: Localized;
}

export interface TechCategory {
  slug: string;
  title: Localized;
  items: Technology[];
}

export const techCategories: TechCategory[] = [
  {
    slug: "platforms",
    title: { fr: "Data Platforms & Cloud", en: "Data Platforms & Cloud" },
    items: [
      {
        name: "Microsoft Fabric",
        context: {
          fr: "Plateforme Data unifiée : ingestion, transformation, analytique",
          en: "Unified Data platform: ingestion, transformation, analytics",
        },
      },
      {
        name: "Microsoft Azure",
        context: {
          fr: "Infrastructure cloud des projets Data & IA",
          en: "Cloud infrastructure for Data & AI projects",
        },
      },
      {
        name: "Google Cloud",
        context: {
          fr: "Services Data et analytiques cloud",
          en: "Cloud Data and analytics services",
        },
      },
      {
        name: "AWS Redshift",
        context: {
          fr: "Entrepôt de données cloud à grande échelle",
          en: "Large-scale cloud data warehouse",
        },
      },
    ],
  },
  {
    slug: "bi",
    title: { fr: "BI & Reporting", en: "BI & Reporting" },
    items: [
      {
        name: "Power BI",
        context: {
          fr: "Tableaux de bord et reporting d'entreprise",
          en: "Enterprise dashboards and reporting",
        },
      },
      {
        name: "Tableau",
        context: {
          fr: "Visualisation et exploration de données",
          en: "Data visualization and exploration",
        },
      },
      {
        name: "Qlik",
        context: {
          fr: "Analytique associative et tableaux de bord",
          en: "Associative analytics and dashboards",
        },
      },
      {
        name: "MyReport",
        context: {
          fr: "Reporting intégré aux outils bureautiques",
          en: "Reporting integrated with office tools",
        },
      },
      {
        name: "Google Analytics",
        context: {
          fr: "Analyse des usages et des parcours digitaux",
          en: "Digital usage and journey analytics",
        },
      },
    ],
  },
  {
    slug: "datascience",
    title: { fr: "Data Science & IA", en: "Data Science & AI" },
    items: [
      {
        name: "Dataiku",
        context: {
          fr: "Plateforme collaborative de Data Science",
          en: "Collaborative Data Science platform",
        },
      },
      {
        name: "Azure ML",
        context: {
          fr: "Industrialisation de modèles de Machine Learning",
          en: "Machine Learning model industrialization",
        },
      },
      {
        name: "SAS",
        context: {
          fr: "Analyse statistique et modélisation",
          en: "Statistical analysis and modeling",
        },
      },
      {
        name: "Scikit-learn",
        context: {
          fr: "Modèles prédictifs : scoring, churn, segmentation",
          en: "Predictive models: scoring, churn, segmentation",
        },
      },
      {
        name: "TensorFlow",
        context: {
          fr: "Apprentissage profond et réseaux de neurones",
          en: "Deep learning and neural networks",
        },
      },
    ],
  },
  {
    slug: "engineering",
    title: { fr: "Data Engineering", en: "Data Engineering" },
    items: [
      {
        name: "Talend",
        context: {
          fr: "Intégration et transformation de données",
          en: "Data integration and transformation",
        },
      },
      {
        name: "SSIS",
        context: {
          fr: "Flux d'intégration de l'écosystème Microsoft",
          en: "Integration pipelines in the Microsoft ecosystem",
        },
      },
      {
        name: "SSAS",
        context: {
          fr: "Modèles analytiques et cubes décisionnels",
          en: "Analytical models and OLAP cubes",
        },
      },
      {
        name: "SSRS",
        context: {
          fr: "Reporting d'entreprise Microsoft",
          en: "Microsoft enterprise reporting",
        },
      },
      {
        name: "SQL",
        context: {
          fr: "Modélisation, requêtage et optimisation",
          en: "Modeling, querying and optimization",
        },
      },
    ],
  },
  {
    slug: "crm-erp",
    title: { fr: "CRM & ERP", en: "CRM & ERP" },
    items: [
      {
        name: "Salesforce",
        context: {
          fr: "Migration et gouvernance des données CRM",
          en: "CRM data migration and governance",
        },
      },
      {
        name: "SAP",
        context: {
          fr: "Transformation et fiabilisation des données ERP",
          en: "ERP data transformation and reliability",
        },
      },
    ],
  },
  {
    slug: "languages",
    title: { fr: "Langages", en: "Languages" },
    items: [
      {
        name: "Python",
        context: {
          fr: "Data Science, automatisation et IA",
          en: "Data Science, automation and AI",
        },
      },
      {
        name: "R",
        context: {
          fr: "Analyse statistique et modélisation",
          en: "Statistical analysis and modeling",
        },
      },
      {
        name: "SQL",
        context: {
          fr: "Langage de référence des bases de données",
          en: "The reference language for databases",
        },
      },
      {
        name: "DAX",
        context: {
          fr: "Mesures et calculs analytiques Power BI",
          en: "Power BI measures and analytical calculations",
        },
      },
      {
        name: "VBA",
        context: {
          fr: "Automatisation des outils bureautiques",
          en: "Office tools automation",
        },
      },
      {
        name: "C++",
        context: {
          fr: "Fondamentaux de la programmation performante",
          en: "Foundations of high-performance programming",
        },
      },
    ],
  },
];
