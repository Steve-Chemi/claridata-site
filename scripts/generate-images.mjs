/**
 * Prépare les photos du site : recadrage, fondu et déclinaisons AVIF / WebP.
 *
 *   node scripts/generate-images.mjs "C:/Users/steve/Downloads/Illustrations"
 *
 * Pour améliorer la netteté : remplacer les originaux du dossier par leur version
 * pleine définition (mêmes noms), puis relancer. Les cadrages sont en proportions,
 * ils s'adaptent donc à la taille des fichiers.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source || !fs.existsSync(source)) {
  console.error('Indiquer le dossier des originaux : node scripts/generate-images.mjs "<dossier>"');
  process.exit(1);
}
const out = path.join(process.cwd(), "public", "images", "site");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const file = (n) => path.join(source, `Gemini_Generated_Image${n === 0 ? "" : `(${n})`}.jpeg`);

/** Images utilisées telles quelles. */
const plain = {
  "maquette-urbaine": 12,
  "equipe-table": 16,
  "entretien-direction": 11,
  "ingenieur-terrain": 15,
  laboratoire: 13,
  serveurs: 10,
  developpeur: 14,
  "bras-robotise": 7,
  passerelles: 6,
  "service-client": 18,
  train: 9,
  atrium: 1,
  foret: 5,
};
/** Images carrées ou hautes, posées à droite d'un fond nuit et fondues, pour un usage plein écran. */
const wide = {
  "duo-dossier": 0,
  "schema-tableau": 4,
  "tableau-de-bord": 3,
  "atelier-ecran": 2,
  microscope: 8,
};
/** Vignettes 16/11, cadrées sur le sujet : [image, gauche, haut, largeur] en proportions de l'original. */
const cards = {
  "duo-dossier-carte": [0, 0, 0.17, 1],
  "schema-tableau-carte": [4, 0, 0.22, 1],
  "laboratoire-carte": [13, 0.37, 0.12, 0.63],
  "serveurs-carte": [10, 0.4, 0.02, 0.6],
  "tableau-de-bord-carte": [3, 0, 0.14, 1],
  "developpeur-carte": [14, 0.4, 0.04, 0.6],
  "atelier-ecran-carte": [2, 0, 0.26, 1],
  "entretien-direction-carte": [11, 0.4, 0.14, 0.6],
  "atrium-carte": [1, 0, 0, 1],
};

const WIDTHS = [640, 1024, 1600, 2400];
const manifest = {};

async function emit(name, buffer) {
  const { width, height } = await sharp(buffer).metadata();
  const widths = [...WIDTHS.filter((w) => w < width * 0.9), width].filter((w) => w <= 2400);
  await Promise.all(
    widths.flatMap((w) => {
      const base = sharp(buffer).resize(w);
      return [
        base.clone().avif({ quality: name === "foret" ? 42 : 58, effort: 4 }).toFile(path.join(out, `${name}-${w}.avif`)),
        base.clone().webp({ quality: name === "foret" ? 58 : 80 }).toFile(path.join(out, `${name}-${w}.webp`)),
      ];
    })
  );
  manifest[name] = { width, height, widths };
}

for (const [name, n] of Object.entries(plain)) await emit(name, await sharp(file(n)).png().toBuffer());

for (const [name, n] of Object.entries(wide)) {
  const { width: w, height: h0 } = await sharp(file(n)).metadata();
  const h = Math.min(h0, w); // une image haute est ramenée au carré
  const W = Math.round((h * 16) / 9);
  const mask = Buffer.from(
    `<svg width="${w}" height="${h}"><defs><linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff" stop-opacity=".12"/><stop offset=".34" stop-color="#fff" stop-opacity=".9"/><stop offset=".42" stop-color="#fff"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`
  );
  const faded = await sharp(file(n))
    .extract({ left: 0, top: 0, width: w, height: h })
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  await emit(
    name,
    await sharp({ create: { width: W, height: h, channels: 3, background: "#0c1424" } })
      .composite([{ input: faded, left: W - w, top: 0 }])
      .png()
      .toBuffer()
  );
}

for (const [name, [n, x, y, share]] of Object.entries(cards)) {
  const { width: w, height: h } = await sharp(file(n)).metadata();
  const cw = Math.floor(w * share);
  const ch = Math.min(Math.floor((cw * 11) / 16), h);
  const left = Math.min(Math.round(w * x), w - cw);
  const top = Math.min(Math.round(h * y), h - ch);
  await emit(name, await sharp(file(n)).extract({ left, top, width: cw, height: ch }).png().toBuffer());
}

fs.writeFileSync(path.join(process.cwd(), "lib", "data", "photos.json"), JSON.stringify(manifest, null, 1) + "\n");
const total = fs.readdirSync(out).reduce((s, f) => s + fs.statSync(path.join(out, f)).size, 0);
console.log(`${Object.keys(manifest).length} photos, ${fs.readdirSync(out).length} fichiers, ${Math.round(total / 1024)} ko`);
