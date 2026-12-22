// Makes every WebP the site serves. Run `npm run images` after changing anything in src/art.
// File names carry a content hash, so they can be cached forever.
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 800, 1200];
const source = "src/art";
const output = "public/art";

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const manifest = {};
const files = (await readdir(source)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();

await Promise.all(
  files.map(async (file) => {
    const name = path.parse(file).name;
    const input = path.join(source, file);
    const { width, height } = await sharp(input).metadata();
    const widths = [...WIDTHS.filter((w) => w < width * 0.9), width];
    const sources = await Promise.all(
      widths.map(async (w) => {
        const data = await sharp(input).resize(w).webp({ quality: w === width ? 88 : 82, effort: 6 }).toBuffer();
        const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
        const out = `${name}-${w}.${hash}.webp`;
        await writeFile(path.join(output, out), data);
        return { src: `/art/${out}`, width: w };
      }),
    );
    manifest[name] = { width, height, sources };
  }),
);

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("src/content/images.json", `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${files.length} images, ${Object.values(manifest).reduce((n, i) => n + i.sources.length, 0)} WebP files`);
