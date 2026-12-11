// Scroll a page from top to bottom and save what the visitor sees at each stop as one contact sheet.
// Scroll-driven and sticky sections only show their real state this way: a --full screenshot does not.
//   node scripts/walk.mjs /work shots/walk-work-1440.jpg [--width 1440] [--stops 12] [--cols 4] [--reduced]
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { chromium } from "playwright-core";
import sharp from "./sharp.mjs";

const [path = "/", out = "shots/walk.jpg", ...rest] = process.argv.slice(2);
const flag = (n, d) => { const i = rest.indexOf(`--${n}`); return i < 0 ? d : rest[i + 1]; };
const width = Number(flag("width", 1440)), height = Number(flag("height", width < 600 ? 780 : 900));
const base = process.env.SITE_URL || "http://localhost:3090";
const executablePath = process.env.CHROME_PATH || `${process.env.HOME}/.local/chrome-for-testing/chrome-mcp-wrapper.sh`;

const browser = await chromium.launch({ executablePath, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: rest.includes("--reduced") ? "reduce" : "no-preference", isMobile: width < 600, hasTouch: width < 600 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
await page.goto(base + path, { waitUntil: "networkidle", timeout: 90_000 });
await page.evaluate(() => document.fonts.ready);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
const max = Math.max(0, total - height);
const stops = Math.min(Number(flag("stops", 12)), Math.max(1, Math.ceil(total / height)));
const shots = [];
let widest = 0;
for (let i = 0; i < stops; i++) {
  const y = stops === 1 ? 0 : Math.round((max * i) / (stops - 1));
  // small steps, so scroll listeners and lazy pictures see the travel
  await page.evaluate(async (to) => { const from = scrollY; for (let k = 1; k <= 6; k++) { scrollTo({ top: from + ((to - from) * k) / 6, behavior: "instant" }); await new Promise((r) => requestAnimationFrame(r)); } }, y);
  await page.waitForTimeout(600);
  widest = Math.max(widest, await page.evaluate(() => document.documentElement.scrollWidth));
  shots.push(await page.screenshot());
}
await browser.close();

const cols = Number(flag("cols", width < 600 ? 6 : 3));
const tw = width < 600 ? 300 : 640, th = Math.round((tw * height) / width), gap = 6;
const tiles = await Promise.all(shots.map((b) => sharp(b).resize(tw, th).toBuffer()));
const rows = Math.ceil(tiles.length / cols);
mkdirSync(dirname(out), { recursive: true });
await sharp({ create: { width: cols * (tw + gap) + gap, height: rows * (th + gap) + gap, channels: 3, background: "#ff00aa" } })
  .composite(tiles.map((input, i) => ({ input, left: gap + (i % cols) * (tw + gap), top: gap + Math.floor(i / cols) * (th + gap) })))
  .jpeg({ quality: 78 }).toFile(out);
console.log(JSON.stringify({ out, width, pageHeight: total, stops, sidewaysScroll: widest > width, widest, errors: [...new Set(errors)] }));
