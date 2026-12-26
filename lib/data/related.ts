import type { PhotoName } from "@/components/Photo";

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

/** Photo de chaque article : plein écran en ouverture, recadrée dans les listes. */
const photos: Record<string, { photo: PhotoName; card: PhotoName }> = {
  "pourquoi-les-projets-data-echouent": { photo: "entretien-direction", card: "entretien-direction-carte" },
  "identifier-un-veritable-cas-usage-ia": { photo: "developpeur", card: "developpeur-carte" },
  "experimentation-industrialisation": { photo: "laboratoire", card: "laboratoire-carte" },
  "reussir-une-migration-de-donnees": { photo: "serveurs", card: "serveurs-carte" },
  "gouvernance-data-transformation-ia": { photo: "schema-tableau", card: "schema-tableau-carte" },
};

/** Les articles créés depuis le CMS sans image reçoivent une photo par défaut. */
export function articlePhoto(slug: string): { photo: PhotoName; card: PhotoName } {
  return photos[slug] ?? { photo: "atrium", card: "atrium-carte" };
}
