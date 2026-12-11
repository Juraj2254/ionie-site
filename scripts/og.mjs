// Draw the share pictures (1200x630) into public/og: one for the site and one per project.
// Needs the site running, for the fonts and pictures:  node scripts/og.mjs   (SITE_URL, default http://localhost:3090)
// Run it again when the home scene, the logo or src/content/work.ts changes.
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import sharp from "./sharp.mjs";

const base = process.env.SITE_URL || "http://localhost:3090";
const executablePath = process.env.CHROME_PATH || `${process.env.HOME}/.local/chrome-for-testing/chrome-mcp-wrapper.sh`;
const logo = (file) => readFileSync(new URL(`../public/logo/${file}`, import.meta.url), "utf8").replace(/role="img" aria-label="ionie"/, "");

// the five projects, read from the one list the site uses
const work = readFileSync(new URL("../src/content/work.ts", import.meta.url), "utf8");
const projects = [...work.matchAll(/\{\s*slug: "([^"]+)",([\s\S]*?)\n  \},/g)].map(([, slug, body]) => {
  const get = (key) => body.match(new RegExp(`${key}: "([^"]*)"`))?.[1] ?? "";
  return { slug, name: get("name"), kind: get("kind"), trade: get("trade"), place: get("place"), sign: get("sign"), ground: get("ground"), ink: get("ink"), accent: get("accent") };
});
if (projects.length !== 5) throw new Error(`Expected five projects in src/content/work.ts, found ${projects.length}`);

// fonts go in as data, a page without an origin may not fetch them from the site
const font = (file) => `url("data:font/woff2;base64,${readFileSync(new URL(`../public/fonts/${file}`, import.meta.url)).toString("base64")}") format("woff2")`;
const fonts = `
  @font-face { font-family: "Geomini"; src: ${font("geomini-800.woff2")}; font-weight: 800; }
  @font-face { font-family: "Golos Text"; src: ${font("golos-text-500.woff2")}; font-weight: 500; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: "Golos Text", sans-serif; }
  h1 { font: 800 1px/0.96 "Geomini", sans-serif; letter-spacing: -0.03em; }
  .logo svg { display: block; height: 100%; width: auto; }`;

const site = `<style>${fonts}
  body { background: #cfe6d3; color: #041307; }
  .plane { position: absolute; left: 50%; bottom: -120px; width: 1500px; transform: translateX(-50%); }
  .logo { position: absolute; left: 50%; top: 44px; height: 40px; transform: translateX(-50%); }
  h1 { position: absolute; left: 0; right: 0; top: 112px; text-align: center; font-size: 78px; }
</style>
<img class="plane" src="${base}/img/home/s1-scene.webp"><img class="plane" src="${base}/img/home/s1-mid.webp"><img class="plane" src="${base}/img/home/s1-near.webp">
<div class="logo">${logo("primary.svg")}</div>
<h1>Motion that makes<br>the phone ring.</h1>`;

const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const card = (p) => `<style>${fonts}
  body { background: ${p.ground}; color: ${p.ink}; }
  .logo { position: absolute; left: 64px; top: 52px; height: 40px; }
  .kind { position: absolute; left: 64px; top: 196px; font-size: 24px; display: flex; gap: 14px; align-items: center; }
  .kind b { font-weight: 500; padding: 6px 16px; border-radius: 99px; background: ${p.accent}; color: ${lum(p.accent) > 0.55 ? "#041307" : "#ffffff"}; }
  h1 { position: absolute; left: 64px; top: 254px; font-size: ${Math.min(104, Math.round(500 / (p.name.length * 0.64)))}px; line-height: 104px; }
  p { position: absolute; left: 64px; top: 388px; width: 440px; font-size: 32px; line-height: 1.22; }
  .shot { position: absolute; left: 610px; top: 116px; width: 760px; border-radius: 18px; overflow: hidden; transform: perspective(1600px) rotateY(-14deg) rotateX(3deg); transform-origin: left center; box-shadow: 0 40px 90px rgb(0 0 0 / 0.45), 0 0 0 1px rgb(128 128 128 / 0.25); }
  .shot img { display: block; width: 100%; height: 475px; object-fit: cover; object-position: top; }
</style>
<div class="logo">${logo(lum(p.ground) > 0.55 ? "primary.svg" : "reversed.svg")}</div>
<div class="kind"><b>${p.kind === "concept" ? "Concept project" : "Client work"}</b><span>${p.trade}, ${p.place}</span></div>
<h1>${p.name}</h1>
<p>${p.sign}</p>
<div class="shot"><img src="${base}/img/work/${p.slug}/home-1440.webp"></div>`;

mkdirSync(new URL("../public/og/", import.meta.url), { recursive: true });
const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [name, html] of [["site", site], ...projects.map((p) => [p.slug, card(p)])]) {
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const out = new URL(`../public/og/${name}.jpg`, import.meta.url).pathname;
  const { size } = await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  console.log(`public/og/${name}.jpg`, `${Math.round(size / 1024)} KB`);
}
await browser.close();
