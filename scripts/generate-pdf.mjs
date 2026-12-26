/**
 * Génère public/claridata-presentation.pdf — la présentation téléchargeable.
 * Usage : node scripts/generate-pdf.mjs
 */
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "claridata-presentation.pdf");
const LOGO = path.join(process.cwd(), "public", "claridata-logo.png");

// Palette dérivée du logo
const NAVY = "#1b2764";
const NAVY_LIGHT = "#5468bc";
const BLUE = "#1e6ff2";
const CYAN = "#06b2e6";
const VIOLET = "#7a3be0";
const MAGENTA = "#e8318a";
const ORANGE = "#f7941d";
const GREY = "#5a6285";

const A4 = [595.28, 841.89];
const MARGIN = 56;
const CONTENT_W = A4[0] - MARGIN * 2;

const doc = new PDFDocument({ size: "A4", margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN }, info: { Title: "Présentation CLARIDATA", Author: "CLARIDATA" } });
doc.pipe(fs.createWriteStream(OUT));

function gradientBar(x, y, w, h = 4) {
  const grad = doc.linearGradient(x, y, x + w, y);
  grad.stop(0, CYAN).stop(0.3, BLUE).stop(0.55, VIOLET).stop(0.8, MAGENTA).stop(1, ORANGE);
  doc.rect(x, y, w, h).fill(grad);
}

function sectionTitle(text, y) {
  doc.font("Helvetica-Bold").fontSize(17).fillColor(NAVY).text(text, MARGIN, y);
  gradientBar(MARGIN, doc.y + 6, 64, 3.5);
  doc.y += 20;
  return doc.y;
}

function footer(pageNum) {
  // Sans marge basse le temps du pied de page : pdfkit ajouterait sinon une page vide
  const bottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc.font("Helvetica").fontSize(8).fillColor(GREY);
  doc.text("CLARIDATA — Conseil et pilotage de la décision par la donnée — contact@claridata.fr — claridata.fr", MARGIN, A4[1] - 42, { width: CONTENT_W, align: "center" });
  doc.text(String(pageNum), MARGIN, A4[1] - 42, { width: CONTENT_W, align: "right" });
  doc.page.margins.bottom = bottom;
}

/* ───────────── Page 1 — Couverture ───────────── */
gradientBar(0, 0, A4[0], 8);
doc.image(LOGO, (A4[0] - 230) / 2, 120, { width: 230 });
doc.font("Helvetica-Bold").fontSize(24).fillColor(NAVY);
doc.text("Transformer la complexité Data et IA", MARGIN, 420, { width: CONTENT_W, align: "center" });
doc.text("en décisions et résultats.", { width: CONTENT_W, align: "center" });
doc.moveDown(1);
doc.font("Helvetica").fontSize(12).fillColor(GREY);
doc.text(
  "Conseil, pilotage et expertise pour les organisations qui souhaitent structurer, accélérer et réussir leurs transformations par la donnée et l'intelligence artificielle.",
  MARGIN + 30, doc.y, { width: CONTENT_W - 60, align: "center", lineGap: 3 }
);
doc.moveDown(2);
doc.font("Helvetica-Bold").fontSize(11).fillColor(BLUE);
doc.text("contact@claridata.fr   ·   claridata.fr", MARGIN, doc.y, { width: CONTENT_W, align: "center" });
gradientBar(0, A4[1] - 8, A4[0], 8);

/* ───────────── Page 2 — Positionnement ───────────── */
doc.addPage();
let y = sectionTitle("Notre positionnement", MARGIN);
doc.font("Helvetica").fontSize(10.5).fillColor(GREY).text(
  "Les transformations Data et IA nécessitent plus que des technologies. Elles exigent une vision claire, un pilotage rigoureux et la capacité à aligner les métiers, les équipes et les enjeux stratégiques. CLARIDATA intervient à l'intersection de la stratégie, des métiers, de la technologie et de l'exécution.",
  MARGIN, doc.y + 4, { width: CONTENT_W, lineGap: 3 }
);

y = doc.y + 24;
sectionTitle("Une expertise qui relie la vision à l'exécution", y);
const pillars = [
  ["Vision stratégique", "Comprendre les enjeux business avant de parler technologie."],
  ["Expertise Data & IA", "Maîtriser les enjeux techniques et fonctionnels."],
  ["Pilotage", "Structurer les décisions, les priorités et les responsabilités."],
  ["Adoption", "Faire en sorte que les solutions soient réellement utilisées."],
];
y = doc.y + 8;
const colW = (CONTENT_W - 16) / 2;
pillars.forEach(([title, text], i) => {
  const px = MARGIN + (i % 2) * (colW + 16);
  const py = y + Math.floor(i / 2) * 74;
  doc.roundedRect(px, py, colW, 62, 8).fillOpacity(0.06).fill(BLUE).fillOpacity(1);
  doc.font("Helvetica-Bold").fontSize(11).fillColor(NAVY).text(title, px + 14, py + 12, { width: colW - 28 });
  doc.font("Helvetica").fontSize(9.5).fillColor(GREY).text(text, px + 14, py + 28, { width: colW - 28, lineGap: 2 });
});
y = y + 2 * 74 + 16;

sectionTitle("Chiffres clés", y);
const statsData = [
  ["7+", "ans d'expérience Data & IA"],
  ["17", "applications métier livrées"],
  ["2", "migrations majeures de systèmes"],
  ["10+", "projets IA pilotés sur un périmètre"],
  ["10", "collaborateurs encadrés"],
  ["5", "secteurs d'activité couverts"],
];
y = doc.y + 8;
const statW = (CONTENT_W - 32) / 3;
statsData.forEach(([num, label], i) => {
  const sx = MARGIN + (i % 3) * (statW + 16);
  const sy = y + Math.floor(i / 3) * 64;
  doc.font("Helvetica-Bold").fontSize(22).fillColor([BLUE, VIOLET, MAGENTA, ORANGE, CYAN, NAVY_LIGHT][i]).text(num, sx, sy, { width: statW, align: "center" });
  doc.font("Helvetica").fontSize(8.5).fillColor(GREY).text(label, sx, sy + 26, { width: statW, align: "center", lineGap: 1 });
});
footer(2);

/* ───────────── Page 3 — Expertises ───────────── */
doc.addPage();
sectionTitle("Nos expertises", MARGIN);
const expertisesData = [
  ["Conseil & pilotage Data / IA", "Structurer la vision, prioriser les initiatives et piloter l'exécution."],
  ["AMOA Data & IA", "Transformer les besoins métiers en solutions concrètes et opérationnelles."],
  ["Gouvernance & qualité des données", "Créer les conditions de confiance nécessaires à la décision et à l'IA."],
  ["Transformation & migration des systèmes", "Sécuriser les transformations de systèmes et la circulation des données."],
  ["BI & pilotage de la performance", "Transformer les données en outils de pilotage réellement utilisés."],
  ["IA appliquée aux métiers", "Identifier les cas d'usage pertinents et les transformer en solutions à valeur."],
  ["Conduite du changement & acculturation", "Faire adopter les nouveaux outils, usages et pratiques."],
];
y = doc.y + 10;
expertisesData.forEach(([title, text], i) => {
  const ey = y + i * 86;
  doc.roundedRect(MARGIN, ey, CONTENT_W, 74, 8).fillOpacity(0.05).fill(i % 2 ? VIOLET : BLUE).fillOpacity(1);
  doc.circle(MARGIN + 26, ey + 37, 13).fill([CYAN, BLUE, VIOLET, MAGENTA, ORANGE, BLUE, VIOLET][i]);
  doc.font("Helvetica-Bold").fontSize(11).fillColor("#ffffff").text(String(i + 1), MARGIN + 26 - 3.5, ey + 31);
  doc.font("Helvetica-Bold").fontSize(11.5).fillColor(NAVY).text(title, MARGIN + 52, ey + 18, { width: CONTENT_W - 70 });
  doc.font("Helvetica").fontSize(9.5).fillColor(GREY).text(text, MARGIN + 52, ey + 38, { width: CONTENT_W - 70, lineGap: 2 });
});
footer(3);

/* ───────────── Page 4 — Réalisations ───────────── */
doc.addPage();
sectionTitle("Réalisations (clients anonymisés)", MARGIN);
const casesData = [
  ["Transformation Data d'un groupe industriel international", "Fiabiliser les données dans le cadre de transformations majeures de systèmes CRM et ERP.", "Données fiabilisées et gouvernance structurée sur des transformations critiques."],
  ["Structuration d'une plateforme Data & IA", "Créer une nouvelle plateforme Data et organiser son adoption.", "Une nouvelle fondation Data permettant de structurer les usages analytiques et IA."],
  ["IA appliquée au service client", "Automatiser la qualification, l'orientation et la synthèse des interactions clients.", "Des usages IA intégrés à des processus opérationnels à fort enjeu."],
  ["Pilotage prédictif de la performance", "Améliorer les décisions grâce à la prévision et au scoring.", "Des outils prédictifs intégrés au pilotage de la performance."],
];
y = doc.y + 10;
casesData.forEach(([title, enjeu, resultat], i) => {
  const cy = y + i * 148;
  doc.roundedRect(MARGIN, cy, CONTENT_W, 134, 8).lineWidth(1).strokeOpacity(0.35).stroke(NAVY_LIGHT).strokeOpacity(1);
  gradientBar(MARGIN + 1, cy + 1, CONTENT_W - 2, 3);
  doc.font("Helvetica-Bold").fontSize(12).fillColor(NAVY).text(title, MARGIN + 16, cy + 16, { width: CONTENT_W - 32 });
  doc.font("Helvetica-Bold").fontSize(9).fillColor(BLUE).text("ENJEU", MARGIN + 16, cy + 46);
  doc.font("Helvetica").fontSize(9.5).fillColor(GREY).text(enjeu, MARGIN + 16, cy + 58, { width: CONTENT_W - 32, lineGap: 2 });
  doc.font("Helvetica-Bold").fontSize(9).fillColor(ORANGE).text("RÉSULTAT", MARGIN + 16, cy + 90);
  doc.font("Helvetica").fontSize(9.5).fillColor(GREY).text(resultat, MARGIN + 16, cy + 102, { width: CONTENT_W - 32, lineGap: 2 });
});
footer(4);

/* ───────────── Page 5 — Technologies, fondateur, contact ───────────── */
doc.addPage();
sectionTitle("Les technologies au service des enjeux", MARGIN);
const techData = [
  ["Data Platforms & Cloud", "Microsoft Fabric · Microsoft Azure · Google Cloud · AWS Redshift"],
  ["BI & Reporting", "Power BI · Tableau · Qlik · MyReport · Google Analytics"],
  ["Data Science & IA", "Dataiku · Azure ML · SAS · Scikit-learn · TensorFlow"],
  ["Data Engineering", "Talend · SSIS · SSAS · SSRS · SQL"],
  ["CRM & ERP", "Salesforce · SAP"],
  ["Langages", "Python · R · SQL · DAX · VBA · C++"],
];
y = doc.y + 8;
techData.forEach(([cat, items], i) => {
  const ty = y + i * 40;
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(NAVY).text(cat, MARGIN, ty);
  doc.font("Helvetica").fontSize(9.5).fillColor(GREY).text(items, MARGIN, ty + 15, { width: CONTENT_W });
});
y = y + techData.length * 40 + 14;

sectionTitle("L'expertise derrière CLARIDATA", y);
doc.font("Helvetica").fontSize(10).fillColor(GREY).text(
  "CLARIDATA est fondée par Steve Chemi, consultant Data & IA spécialisé dans le pilotage de transformations complexes, la gouvernance de la donnée, la Business Intelligence et l'IA appliquée. Son parcours combine une expertise technique en Data et IA avec une expérience significative du pilotage de programmes, de la coordination d'équipes et de l'accompagnement de directions métiers.",
  MARGIN, doc.y + 4, { width: CONTENT_W, lineGap: 3 }
);

y = doc.y + 28;
doc.roundedRect(MARGIN, y, CONTENT_W, 84, 10);
const gradCta = doc.linearGradient(MARGIN, y, MARGIN + CONTENT_W, y);
gradCta.stop(0, BLUE).stop(0.5, VIOLET).stop(1, MAGENTA);
doc.fill(gradCta);
doc.font("Helvetica-Bold").fontSize(14).fillColor("#ffffff").text("Un projet Data ou IA complexe à structurer ?", MARGIN, y + 18, { width: CONTENT_W, align: "center" });
doc.font("Helvetica").fontSize(10.5).fillColor("#ffffff").text("Planifiez un échange découverte de 30 minutes : contact@claridata.fr · claridata.fr", MARGIN, y + 44, { width: CONTENT_W, align: "center" });
footer(5);

doc.end();
console.log("PDF généré :", OUT);
