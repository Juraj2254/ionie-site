#!/usr/bin/env node
/**
 * AC-28 / AC-29 proof: the nav is data-driven.
 *
 * Copies the repo to a temp dir, edits ONLY src/config/nav.ts there (adds entries),
 * builds and starts that copy, and checks in a real browser that the new entries
 * appear in the header bar, the full-screen phone panel and the footer on all six
 * pages, and that 7 header entries fit the bar at 820/1024/1440 px (no overflow,
 * no wrap) and the phone panel at 390/768 px.
 * The working tree is never modified, so nothing has to be reverted.
 *
 *   pnpm test:nav            (needs Chrome; CHROME_PATH defaults to /usr/bin/google-chrome)
 *   NAV_TEST_OUT=dir         where screenshots + result.json go (default .nav-test/)
 */
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.resolve(process.env.NAV_TEST_OUT ?? path.join(ROOT, ".nav-test"));
const CHROME = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";
const PORT = Number(process.env.NAV_TEST_PORT ?? 3399);
const BASE = `http://localhost:${PORT}`;

/** Entries appended to the navItems array. Hrefs point at anchors that exist on the home page. */
const SCENARIOS = {
  "ac28-one-entry": [{ label: "Test unos", href: "/#problem", group: "stranice", inHeader: true }],
  "ac29-seven-entries": [
    { label: "Što radimo", href: "/#put", group: "stranice", inHeader: true },
    { label: "Cijene", href: "/#usluge", group: "stranice", inHeader: true },
    { label: "Pitanja", href: "/#kontakt", group: "stranice", inHeader: true },
  ],
};

const MARKER = "] as const satisfies readonly NavItem[];";

function patchNav(copyDir, entries) {
  const file = path.join(copyDir, "src/config/nav.ts");
  const src = fs.readFileSync(file, "utf8");
  if (!src.includes(MARKER)) throw new Error("nav.ts marker not found; update the test");
  const lines = entries.map((e) => `  ${JSON.stringify(e)},`).join("\n");
  fs.writeFileSync(file, src.replace(MARKER, `${lines}\n${MARKER}`));
  return src;
}

function copyRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ionie-nav-"));
  for (const name of fs.readdirSync(ROOT)) {
    if ([".git", ".next", "node_modules", ".done", ".nav-test"].includes(name)) continue;
    fs.cpSync(path.join(ROOT, name), path.join(dir, name), { recursive: true });
  }
  // Real install from the local pnpm store (Turbopack will not follow a node_modules symlink out of the root).
  execFileSync("pnpm", ["install", "--prefer-offline", "--frozen-lockfile", "--reporter=silent"], { cwd: dir, stdio: ["ignore", "ignore", "inherit"] });
  return dir;
}

async function startServer(dir) {
  const child = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], { cwd: dir, stdio: "pipe" });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(BASE)).ok) return child;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  child.kill();
  throw new Error("server did not start");
}

const ROUTES = ["/", "/usluge", "/reference", "/kontakt", "/privatnost", "/blog"];

/** Header bar metrics at one width: links shown, wrapping, overflow (design markup: .site-header / .site-nav). */
const barMetrics = () => {
  const header = document.querySelector(".site-header");
  const links = [...header.querySelectorAll(".site-nav a")].filter((a) => a.getClientRects().length > 0);
  const minH = Math.min(...links.map((a) => a.getBoundingClientRect().height));
  return {
    headerHeight: Math.round(header.getBoundingClientRect().height),
    inlineNavShown: links.length > 0,
    navLines: new Set(links.map((a) => Math.round(a.getBoundingClientRect().top))).size,
    labelsWrapped: links.filter((a) => a.getClientRects().length > 1 || a.getBoundingClientRect().height > minH * 1.5).length,
    headerOverflowPx: header.scrollWidth - header.clientWidth,
    pageOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
  };
};

async function check(browser, scenario, expectedHeader, added) {
  const result = { scenario, expectedHeaderCount: expectedHeader.length, pages: {} };
  const shot = (route) => (route === "/" ? "home" : route.slice(1));
  for (const route of ROUTES) {
    const r = {};
    // desktop 1440
    const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await d.goto(BASE + route);
    r.desktopHeader = await d.locator(".site-header .site-nav a").allInnerTexts();
    r.footer = await d.locator("footer .foot-col a").allInnerTexts();
    r.desktopLayout = await d.evaluate(barMetrics);
    await d.screenshot({ path: path.join(OUT, `${scenario}-${shot(route)}-1440.png`) });
    await d.close();
    // in-between widths: 820 (narrowest inline nav, > 800px) and 1024
    r.tabletLayout = {};
    for (const width of [820, 1024]) {
      const t = await browser.newPage({ viewport: { width, height: 1024 } });
      await t.goto(BASE + route);
      r.tabletLayout[width] = await t.evaluate(barMetrics);
      if (route === "/") await t.screenshot({ path: path.join(OUT, `${scenario}-${width}.png`) });
      await t.close();
    }
    // phone menus at 390 and 768 (full-screen .nav-panel driven by /assets/motion.js)
    r.phoneMenu = {};
    r.phoneMenuAllVisible = true;
    for (const width of [390, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1024 }, isMobile: true, hasTouch: true });
      const m = await ctx.newPage();
      await m.goto(BASE + route, { waitUntil: "networkidle" });
      await m.locator('script[data-design-src="/assets/motion.js"]').waitFor({ state: "attached" });
      await m.waitForTimeout(500);
      await m.locator(".nav-toggle").click();
      await m.locator("#nav-panel").waitFor({ state: "visible" });
      await m.waitForTimeout(500);
      r.phoneMenu[width] = await m.locator("#nav-panel a").allInnerTexts();
      const visible = await m.evaluate(() =>
        [...document.querySelectorAll("#nav-panel a")].every((a) => {
          const b = a.getBoundingClientRect();
          return b.width > 0 && b.height >= 44 && b.right <= window.innerWidth && b.bottom <= window.innerHeight;
        }),
      );
      r.phoneMenuAllVisible = r.phoneMenuAllVisible && visible;
      if (route === "/") await m.screenshot({ path: path.join(OUT, `${scenario}-${width}-menu.png`) });
      await ctx.close();
    }

    const wantHeader = JSON.stringify(expectedHeader.map((i) => i.label));
    const bar = [r.desktopLayout, ...Object.values(r.tabletLayout)];
    r.pass =
      JSON.stringify(r.desktopHeader) === wantHeader &&
      Object.values(r.phoneMenu).every((labels) => JSON.stringify(labels) === wantHeader) &&
      added.every((a) => r.footer.includes(a.label)) &&
      r.phoneMenuAllVisible &&
      bar.every((l) => l.inlineNavShown && l.navLines === 1 && l.labelsWrapped === 0 && l.headerOverflowPx <= 0 && l.pageOverflowPx <= 0);
    result.pages[route] = r;
  }
  result.pass = Object.values(result.pages).every((p) => p.pass);
  return result;
}

function currentHeaderItems(src) {
  // the shipped entries, parsed from the source (labels + inHeader), in order
  return [...src.matchAll(/\{ label: "([^"]+)", href: "([^"]+)", group: "([^"]+)", inHeader: (true|false) \}/g)].map(
    (m) => ({ label: m[1], href: m[2], group: m[3], inHeader: m[4] === "true" }),
  );
}

const EXCLUDES = ["--exclude=node_modules", "--exclude=.git", "--exclude=.next", "--exclude=.done", "--exclude=.nav-test", "--exclude=next-env.d.ts"];

/** `diff` exits 1 when inputs differ; that is the expected case here. */
function diffOutput(args) {
  try {
    return execFileSync("diff", args, { encoding: "utf8" });
  } catch (e) {
    if (e.status === 1) return e.stdout;
    throw e;
  }
}

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const results = [];
let failed = false;
try {
  for (const [scenario, added] of Object.entries(SCENARIOS)) {
    const dir = copyRepo();
    try {
      const original = patchNav(dir, added);
      const shipped = currentHeaderItems(original);
      const header = [...shipped, ...added].filter((i) => i.inHeader);
      // Evidence that only the config changed in the test copy.
      const changed = diffOutput(["-rq", ...EXCLUDES, ROOT, dir]);
      fs.writeFileSync(path.join(OUT, `${scenario}-changed-files.txt`), changed);
      fs.writeFileSync(path.join(OUT, `${scenario}.diff`), diffOutput(["-u", path.join(ROOT, "src/config/nav.ts"), path.join(dir, "src/config/nav.ts")]));
      execFileSync("node_modules/.bin/next", ["build"], { cwd: dir, stdio: ["ignore", "ignore", "inherit"] });
      const server = await startServer(dir);
      try {
        const r = await check(browser, scenario, header, added);
        r.configEntries = shipped.length + added.length;
        r.changedFiles = changed.trim().split("\n");
        r.pass = r.pass && r.changedFiles.length === 1 && r.changedFiles[0].includes("src/config/nav.ts");
        results.push(r);
        if (!r.pass) failed = true;
      } finally {
        server.kill();
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
} finally {
  await browser.close();
}
fs.writeFileSync(path.join(OUT, "result.json"), JSON.stringify(results, null, 2));
for (const r of results) {
  console.log(`${r.pass ? "PASS" : "FAIL"} ${r.scenario}: ${r.configEntries} config entries, ${r.expectedHeaderCount} in header`);
  for (const [route, p] of Object.entries(r.pages)) {
    console.log(`  ${route}  header=${JSON.stringify(p.desktopHeader)}`);
    console.log(`  ${route}  phone menu=${JSON.stringify(p.phoneMenu)} allVisible=${p.phoneMenuAllVisible}`);
    console.log(`  ${route}  footer=${JSON.stringify(p.footer)}`);
    console.log(`  ${route}  1440=${JSON.stringify(p.desktopLayout)} 820/1024=${JSON.stringify(p.tabletLayout)}`);
  }
}
console.log(`output: ${OUT}`);
process.exit(failed ? 1 : 0);
