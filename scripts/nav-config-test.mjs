#!/usr/bin/env node
/**
 * AC-28 / AC-29 proof: the nav is data-driven.
 *
 * Copies the repo to a temp dir, edits ONLY src/config/nav.ts there (adds entries),
 * builds and starts that copy, and checks in a real browser that the new entries
 * appear in the header, the phone menu and the footer on / and /privatnost, and
 * that 7 header entries fit at 1440 px (no overflow, no wrap) and in the 390 px menu.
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

/** Entries appended to the navItems array. Hrefs are existing landing anchors, so AC-32 stays intact. */
const SCENARIOS = {
  "ac28-one-entry": [{ label: "Test unos", href: "/#problem", group: "studio", inHeader: true }],
  "ac29-seven-entries": [
    { label: "Što radimo", href: "/#sto-radimo", group: "usluge", inHeader: true },
    { label: "O studiju", href: "/#o-studiju", group: "studio", inHeader: true },
    { label: "Pitanja", href: "/#pitanja", group: "studio", inHeader: true },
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

async function check(browser, scenario, expectedHeader, added) {
  const result = { scenario, expectedHeaderCount: expectedHeader.length, pages: {} };
  for (const route of ["/", "/privatnost"]) {
    const r = {};
    // desktop 1440
    const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await d.goto(BASE + route);
    r.desktopHeader = await d.locator("header nav[aria-label='Glavna navigacija'] a").allInnerTexts();
    r.footer = await d.locator("footer nav a").allInnerTexts();
    r.desktopLayout = await d.evaluate(() => {
      const header = document.querySelector("header");
      const row = header.firstElementChild;
      const lis = [...header.querySelectorAll("nav[aria-label='Glavna navigacija'] li")];
      return {
        headerHeight: Math.round(header.getBoundingClientRect().height),
        rowOverflowPx: row.scrollWidth - row.clientWidth,
        pageOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
        navLines: new Set(lis.map((li) => Math.round(li.getBoundingClientRect().top))).size,
        labelsWrapped: lis.filter((li) => li.getBoundingClientRect().height > 48).length,
      };
    });
    if (route === "/") await d.screenshot({ path: path.join(OUT, `${scenario}-1440.png`) });
    await d.close();
    // in-between widths: 768 (phone menu) and 1024 (first width with the inline nav)
    r.tabletLayout = {};
    for (const width of [768, 1024]) {
      const t = await browser.newPage({ viewport: { width, height: 1024 } });
      await t.goto(BASE + route);
      r.tabletLayout[width] = await t.evaluate(() => {
        const header = document.querySelector("header");
        const row = header.firstElementChild;
        const lis = [...header.querySelectorAll("nav[aria-label='Glavna navigacija'] li")].filter((li) => li.getClientRects().length > 0);
        return {
          headerHeight: Math.round(header.getBoundingClientRect().height),
          desktopNavShown: lis.length > 0,
          labelsWrapped: lis.filter((li) => li.getBoundingClientRect().height > 48).length,
          rowOverflowPx: row.scrollWidth - row.clientWidth,
          pageOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      if (route === "/") await t.screenshot({ path: path.join(OUT, `${scenario}-${width}.png`) });
      await t.close();
    }
    // phone 390 menu
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const m = await ctx.newPage();
    await m.goto(BASE + route);
    await m.getByRole("button", { name: "Otvori izbornik" }).click();
    await m.locator("[role=dialog]").waitFor();
    await m.waitForTimeout(500);
    r.phoneMenu = await m.locator("[role=dialog] nav li a").allInnerTexts();
    r.phoneMenuAllVisible = await m.evaluate(() => {
      const dlg = document.querySelector("[role=dialog]");
      return [...dlg.querySelectorAll("nav li a")].every((a) => {
        const b = a.getBoundingClientRect();
        return b.width > 0 && b.height >= 44 && b.right <= window.innerWidth;
      });
    });
    if (route === "/") await m.screenshot({ path: path.join(OUT, `${scenario}-390-menu.png`) });
    await ctx.close();

    const wantHeader = expectedHeader.map((i) => i.label);
    r.pass =
      JSON.stringify(r.desktopHeader) === JSON.stringify(wantHeader) &&
      JSON.stringify(r.phoneMenu) === JSON.stringify(wantHeader) &&
      added.every((a) => r.footer.includes(a.label)) &&
      r.phoneMenuAllVisible &&
      r.desktopLayout.rowOverflowPx <= 0 &&
      r.desktopLayout.pageOverflowPx <= 0 &&
      r.desktopLayout.navLines === 1 &&
      r.desktopLayout.labelsWrapped === 0 &&
      Object.values(r.tabletLayout).every((l) => l.rowOverflowPx <= 0 && l.pageOverflowPx <= 0 && l.labelsWrapped === 0);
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
    console.log(`  ${route}  1440=${JSON.stringify(p.desktopLayout)} 768/1024=${JSON.stringify(p.tabletLayout)}`);
  }
}
console.log(`output: ${OUT}`);
process.exit(failed ? 1 : 0);
