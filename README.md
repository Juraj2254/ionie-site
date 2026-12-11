# ionie-site

ionie.io, version 3. English only. Next.js 16 (App Router, TypeScript).

Status: live on ionie.io since 2026-12-11. Work on a branch. Nothing goes to `main` or to production without the owner's yes. `main` deploys to ionie.io through Cloudflare Workers Builds.

Read `AGENTS.md` first. It holds the brand in six lines, the rules that do not bend and the map of the folders.

## Run

```
pnpm install
pnpm exec next dev --port 3090
pnpm typecheck
pnpm build && pnpm start
```

## Pages

| Address | What it is |
| --- | --- |
| `/` | One scroll that ends in a phone ringing |
| `/work` | The five projects |
| `/work/fallow`, `/work/halfhour`, `/work/headroom` | Concept projects. Each site is live at `<slug>.ionie.io` |
| `/work/pd-aktivnatura`, `/work/odvis` | Client work |
| `/services` | What a business gets |
| `/contact` | Book a call, or the form |
| `/privacy` | Privacy notice |

The old Croatian pages and the `/en` tree redirect to these. The list is in `next.config.ts`.

## Brand

`brand/brand.json` is the source. `src/styles/tokens.css` carries it into the site.

| Path | What it holds |
| --- | --- |
| `brand/logo/`, `brand/build_logo.py` | Logo files and the script that draws them |
| `brand/fonts/` | Geomini and Golos Text |
| `brand/imagery/raw/`, `brand/imagery/prompts.md` | The miniature pictures and the prompts that made them |
| `brand/imagery/export.mjs` | Writes the WebP files and `layers.json` to `public/img/home/` |

## Look at a page

```
node scripts/shot.mjs /work shots/work-390.png --width 390 --full
```

It saves a screenshot and reports sideways scroll, console errors and text under 12 px. Flags: `--scroll 0.5`, `--reduced`, `--height`, `--wait`. `SITE_URL=https://…` points it at another site.

```
node scripts/walk.mjs /work shots/work-walk.jpg --width 390 --stops 12 --cols 6
```

It scrolls the page top to bottom and saves the frames as one sheet. Use it for pages that move on scroll. `--reduced` shows the page with motion turned off.

## Styles

A plain stylesheet beside each component, with one class prefix per area (`hm-`, `wk-`, `svs-`), or CSS Modules. Library components that more than one page uses live in `src/components/kit/`. `next.config.ts` keeps `*.module.css` out of the Tailwind loader. Without that, module class names come back empty.

## Share pictures

`public/og/` holds one picture for the site and one per project, 1200 by 630. `pageMetadata` in `src/config/seo.ts` uses `site.jpg` unless a page passes its own `image`. Draw them again with the site running: `node scripts/og.mjs`. Do that when the home scene, the logo or `src/content/work.ts` changes.

## Contact form

The form posts JSON to `/api/kontakt?lang=en`. Fields: `ime`, `email`, `poruka`, `privola`, the honeypot `web_stranica` and `elapsedMs`. The endpoint sends through Brevo (`src/lib/brevo.ts`). Variables are listed in `.env.example`. Without them the endpoint answers 503.

## Deploy

Cloudflare Workers through OpenNext. The build command on Cloudflare is `IONIE_CLOUDFLARE_BUILD=1 NEXT_PUBLIC_IONIE_PRODUCTION=true pnpm exec opennextjs-cloudflare build`, then `pnpm exec opennextjs-cloudflare deploy`. Pages are `noindex` unless `NEXT_PUBLIC_IONIE_PRODUCTION=true`.

Preview: `npx -y vercel@latest deploy --scope jurajvesligaj-7481s-projects` builds this folder in the Vercel project `ionie-site`. The address sits behind the Vercel login and carries `noindex`. Never add `--prod`. `.vercelignore` keeps the raw pictures and screenshots out of the upload.
