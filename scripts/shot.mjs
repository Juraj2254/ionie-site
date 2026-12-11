// Take a screenshot of a page on the running dev server, so you can look at what you built.
//   node scripts/shot.mjs /work/fallow shots/fallow-1440.png [--width 1440] [--height 900] [--full] [--scroll 0.5] [--reduced] [--wait 800]
// --full captures the whole page. --scroll 0..1 scrolls that share of the page first. --reduced sets prefers-reduced-motion.
// Also prints: scrollWidth against the viewport (sideways scroll), console errors, and text smaller than 12 px.
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { chromium } from "playwright-core";

const [path = "/", out = "shots/shot.png", ...rest] = process.argv.slice(2);
const flag = (n, d) => { const i = rest.indexOf(`--${n}`); return i < 0 ? d : rest[i + 1] ?? true; };
const has = (n) => rest.includes(`--${n}`);
const width = Number(flag("width", 1440)), height = Number(flag("height", width < 600 ? 780 : 900));
const base = process.env.SITE_URL || "http://localhost:3090";
const executablePath = process.env.CHROME_PATH || `${process.env.HOME}/.local/chrome-for-testing/chrome-mcp-wrapper.sh`;

const browser = await chromium.launch({ executablePath, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: has("reduced") ? "reduce" : "no-preference", isMobile: width < 600, hasTouch: width < 600 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(base + path, { waitUntil: "networkidle", timeout: 90_000 });
await page.evaluate(() => document.fonts.ready);
const scroll = Number(flag("scroll", 0));
if (scroll) await page.evaluate((s) => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * s), scroll);
await page.waitForTimeout(Number(flag("wait", 800)));
const report = await page.evaluate(() => {
  const small = [...document.querySelectorAll("body *")].filter((el) => {
    if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
    const s = getComputedStyle(el); const r = el.getBoundingClientRect();
    return r.width > 0 && s.visibility !== "hidden" && parseFloat(s.fontSize) < 12;
  }).length;
  return { scrollWidth: document.documentElement.scrollWidth, viewport: innerWidth, pageHeight: document.documentElement.scrollHeight, textUnder12px: small };
});
mkdirSync(dirname(out), { recursive: true });
await page.screenshot({ path: out, fullPage: has("full") });
await browser.close();
// On a phone the browser widens the viewport to fit content that overflows, so compare with the width that was asked for.
console.log(JSON.stringify({ out, asked: width, ...report, sidewaysScroll: report.scrollWidth > width, errors }, null, 1));
