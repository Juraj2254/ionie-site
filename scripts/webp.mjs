// Convert a picture to WebP, keeping transparency.
//   node scripts/webp.mjs in.png public/img/work/fallow/home-1440.webp [--width 1440] [--quality 82]
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "./sharp.mjs";

const [src, out, ...rest] = process.argv.slice(2);
if (!src || !out) { console.error("usage: node scripts/webp.mjs <in> <out.webp> [--width n] [--quality n]"); process.exit(1); }
const flag = (n, d) => { const i = rest.indexOf(`--${n}`); return i < 0 ? d : Number(rest[i + 1]); };
mkdirSync(dirname(out), { recursive: true });
let img = sharp(src);
const width = flag("width", 0);
if (width) img = img.resize({ width, withoutEnlargement: true });
const info = await img.webp({ quality: flag("quality", 82), alphaQuality: 90 }).toFile(out);
console.log(`${out} ${info.width}x${info.height} ${Math.round(info.size / 1024)} kB`);
