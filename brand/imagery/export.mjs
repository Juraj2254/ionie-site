// Exports the raw pictures in brand/imagery/raw to WebP for the site, and writes layers.json:
// each file's size, whether it has transparency, and the box of its visible part in percent of the frame.
//   node brand/imagery/export.mjs
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import sharp from "../../scripts/sharp.mjs";

const RAW = new URL("./raw/", import.meta.url).pathname;
const OUT = new URL("../../public/img/home/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const layers = {};
for (const f of readdirSync(RAW).sort()) {
  const name = f.replace(/\.(png|jpe?g)$/, "");
  const img = sharp(RAW + f);
  const meta = await img.metadata();
  const scene = name.endsWith("-scene");
  const width = Math.min(meta.width, scene || name.startsWith("s") ? 2560 : 1600);
  const out = img.resize({ width });
  const info = await (meta.hasAlpha ? out.webp({ quality: 84, alphaQuality: 90 }) : out.webp({ quality: 80 })).toFile(`${OUT}${name}.webp`);
  let box = null, coverage = null;
  if (meta.hasAlpha) {
    const { data, info: a } = await sharp(RAW + f).resize({ width: 400 }).extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
    let x0 = a.width, y0 = a.height, x1 = -1, y1 = -1, n = 0;
    for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) if (data[y * a.width + x] > 24) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const pc = (v, t) => Math.round((v / t) * 1000) / 10;
    box = { left: pc(x0, a.width), top: pc(y0, a.height), right: pc(x1 + 1, a.width), bottom: pc(y1 + 1, a.height) };
    coverage = pc(n, a.width * a.height);
  }
  layers[`${name}.webp`] = { width: info.width, height: info.height, transparent: !!meta.hasAlpha, visibleBoxPercent: box, coveragePercent: coverage, kB: Math.round(info.size / 1024) };
}
writeFileSync(`${OUT}layers.json`, JSON.stringify(layers, null, 1) + "\n");
console.log(JSON.stringify(layers, null, 1));
