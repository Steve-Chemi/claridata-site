/**
 * Détoure le logo (fond blanc → transparent) et produit toutes ses déclinaisons.
 *
 *   node scripts/generate-logo.mjs "../Claridata logo.png"
 */
import sharp from "sharp";

const source = process.argv[2] ?? "../Claridata logo.png";
const { data, info } = await sharp(source).flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const low = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
const out = Buffer.alloc(w * h * 4);
const R = 3;

for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const v = low(i);
    if (v > 240) continue; // fond
    // Couleur pleine la plus proche : un pixel de contour en est un mélange avec le blanc
    let best = i;
    for (let dy = -R; dy <= R; dy++)
      for (let dx = -R; dx <= R; dx++) {
        const X = x + dx, Y = y + dy;
        if (X >= 0 && Y >= 0 && X < w && Y < h && low(Y * w + X) < low(best)) best = Y * w + X;
      }
    const share = (255 - v) / (255 - low(best));
    const solid = share > 0.8;
    const from = solid ? i : best;
    data.copy(out, i * 4, from * 3, from * 3 + 3);
    out[i * 4 + 3] = solid ? 255 : Math.round(255 * share);
  }

const raw = { raw: { width: w, height: h, channels: 4 } };
const png = { compressionLevel: 9 };
const logo = await sharp(out, raw).png(png).toBuffer();
await sharp(logo).toFile("public/claridata-logo.png");

// Pictogramme seul : tout ce qui se trouve au-dessus du nom
const symbol = await sharp(await sharp(logo).extract({ left: 0, top: 0, width: w, height: Math.round(h * 0.6) }).toBuffer()).trim().png().toBuffer();
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
await sharp(symbol).resize({ width: 480 }).png(png).toFile("public/claridata-icon.png");
const square = (size, pad) =>
  sharp(symbol)
    .resize({ width: size - 2 * pad, height: size - 2 * pad, fit: "contain", background: clear })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: clear })
    .png(png);
await square(512, 12).toFile("app/icon.png");
await square(180, 14).toFile("app/apple-icon.png");

// Image de partage (réseaux sociaux, messageries) : fond noir, lettres bleu nuit passées en blanc
const light = Buffer.from(out);
for (let i = Math.round(h * 0.6) * w; i < w * h; i++) {
  const [r, g, b] = light.subarray(i * 4, i * 4 + 3);
  if (r < 60 && g < 60 && b < 140) light.fill(255, i * 4, i * 4 + 3);
}
const share = await sharp(await sharp(light, raw).png().toBuffer()).trim().resize({ height: 500 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#000" } })
  .composite([{ input: share }])
  .png(png)
  .toFile("public/claridata-partage.png");
