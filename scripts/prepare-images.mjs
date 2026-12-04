// Build smaller derivatives from the original photos, without replacing them.
// The static export serves responsive WebP files without an image server.
import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sources = JSON.parse(await readFile(new URL("../app/photo-sources.json", import.meta.url), "utf8"));
const widths = [160, 320, 640, 960];
const root = new URL("../public/", import.meta.url);
const output = new URL("images/responsive/", root);
await mkdir(output, { recursive: true });
let count = 0;
for (const [src, [width, height]] of Object.entries(sources)) {
  const original = new URL(src.slice(1), root);
  const metadata = await sharp(original.pathname).metadata();
  if (metadata.width !== width || metadata.height !== height) throw new Error(`Unexpected dimensions: ${src}`);
  const name = path.basename(src, ".webp");
  const sourceTime = (await stat(original)).mtimeMs;
  for (const w of widths.filter(w => w < width)) {
    const dest = new URL(`${name}-${w}.webp`, output);
    const existing = await stat(dest).catch(() => null);
    if (!existing || existing.mtimeMs < sourceTime) {
      await sharp(original.pathname).resize({ width: w, withoutEnlargement: true }).webp({ quality: 84, effort: 4 }).toFile(dest.pathname);
    }
    count++;
  }
}
console.log(`Responsive photos ready: ${count} variants. Original images preserved.`);
