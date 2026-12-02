#!/usr/bin/env node
/**
 * Renders the static social card and the raster logo used in JSON-LD:
 *   public/og/ionie-og-1200x630.jpg  (from scripts/og/og.html)
 *   public/og/ionie-en-og-1200x630.jpg (from scripts/og/og-en.html)
 *   public/og/logo-lockup.png        (raster of public/logo/lockup-horizontal.svg, for JSON-LD)
 *   node scripts/build-og.mjs        (CHROME_PATH defaults to /usr/bin/google-chrome)
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
try {
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await card.goto(pathToFileURL(path.join(ROOT, "scripts/og/og.html")).href, { waitUntil: "networkidle" });
  await card.evaluate(() => document.fonts.ready);
  const fontOk = await card.evaluate(() =>
    Array.from(document.fonts).some((font) => font.family === "Mona Sans" && font.status === "loaded"),
  );
  if (!fontOk) throw new Error("Mona Sans did not load");
  await card.screenshot({ path: path.join(ROOT, "public/og/ionie-og-1200x630.jpg"), type: "jpeg", quality: 90 });

  await card.goto(pathToFileURL(path.join(ROOT, "scripts/og/og-en.html")).href, { waitUntil: "networkidle" });
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: path.join(ROOT, "public/og/ionie-en-og-1200x630.jpg"), type: "jpeg", quality: 90 });

  const logo = await browser.newPage({ viewport: { width: 1024, height: 320 }, deviceScaleFactor: 1 });
  const svg = fs.readFileSync(path.join(ROOT, "public/logo/lockup-horizontal.svg"), "utf8");
  await logo.setContent(`<html><body style="margin:0;background:transparent"><div style="width:1024px">${svg}</div></body></html>`);
  await logo.addStyleTag({ content: "svg{display:block;width:1024px;height:auto}" });
  const box = await logo.locator("svg").boundingBox();
  await logo.screenshot({ path: path.join(ROOT, "public/og/logo-lockup.png"), omitBackground: true, clip: { x: 0, y: 0, width: 1024, height: Math.ceil(box.height) } });
} finally {
  await browser.close();
}
console.log("wrote HR and EN Open Graph cards and public/og/logo-lockup.png");
