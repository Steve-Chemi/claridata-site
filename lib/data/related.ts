/** Maillage interne entre expertises et articles Insights (référence croisée pour le SEO). */

export const expertiseToArticles: Record<string, string[]> = {
  "conseil-pilotage": ["pourquoi-les-projets-data-echouent", "experimentation-industrialisation"],
  "gouvernance-qualite": ["gouvernance-data-transformation-ia", "pourquoi-les-projets-data-echouent"],
  "transformation-migration": ["reussir-une-migration-de-donnees"],
  "ia-metiers": ["identifier-un-veritable-cas-usage-ia", "experimentation-industrialisation"],
};

export const articleToExpertise: Record<string, string> = {
  "pourquoi-les-projets-data-echouent": "conseil-pilotage",
  "identifier-un-veritable-cas-usage-ia": "ia-metiers",
  "experimentation-industrialisation": "ia-metiers",
  "reussir-une-migration-de-donnees": "transformation-migration",
  "gouvernance-data-transformation-ia": "gouvernance-qualite",
};
