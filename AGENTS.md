<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ionie site, v3

English only. One brand, written in `brand/brand.json`. Read that file before you write a word or pick a colour.

## The brand in six lines

- Idea: every scroll ends in a call. Tagline: "Motion that makes the phone ring."
- Readers are owners of service businesses. They have never heard the word WebGL. Write for them.
- Colour: Answer `#1fd65f` owns the brand. Ink, Paper, Pine, Mint and Leaf support it. No second accent hue.
- Type: Geomini 800 for headings, Golos Text for reading. Both load from `src/styles/tokens.css`.
- The ring: one heavy ring per screen, a true circle, never tilted. The dot appears only where a call can be made.
- Pictures: trade worlds built as tabletop miniatures in daylight. Never stock, never people posing.

## Rules that do not bend

- Say "we". No personal name anywhere on the site.
- No prices.
- No invented numbers, reviews, clients or awards.
- Fallow, Halfhour and Headroom are concept projects with invented details. Label them "Concept project". AktivNatura and Odvis are client work.
- Case studies are for owners, not developers. No framework names, no code words. Show the effect, then say it in one plain sentence.
- No taglines above headings, no helper text, no footnotes that explain an interaction, no decorative strips on the edge of cards.
- Never type the name "ionie" in a font as a logo. Use `<Logo />` or the files in `public/logo/`.
- Nothing goes to `main` or to production without the owner's yes.

## Where things are

| Path | What it holds |
| --- | --- |
| `brand/brand.json` | Strategy, palette, type, gradients, voice, imagery style |
| `brand/logo/`, `brand/build_logo.py` | Logo files and the script that draws them |
| `brand/imagery/` | Pictures made for the brand, with their prompts |
| `src/styles/tokens.css` | Brand tokens as CSS variables |
| `src/styles/base.css` | Reset, type, `.btn`, `.dot`, `.wrap`, header, footer |
| `src/components/site/` | `Logo`, `Ring`, `SiteHeader`, `SiteFooter` |
| `src/components/kit/` | Library components that more than one page uses: `NowCard`, `NotchSlider`, `BeforeAfter` |
| `src/config/site.ts` | Nav, `CALL_HREF` (the booking calendar), `CONTACT_HREF`, `EMAIL` |
| `src/config/seo.ts` | `pageMetadata()` and the sitemap list |
| `src/content/work.ts` | The five projects with their colours, sentences and live addresses |
| `src/app/api/kontakt/route.ts` | Contact form endpoint. Post to `/api/kontakt?lang=en` |

## How a page is built

- A page is a folder in `src/app/`. Its parts go in `src/components/<area>/`. Its styles sit beside the parts: a plain stylesheet with one class prefix per area (`hm-`, `wk-`, `svs-`), or CSS Modules.
- Use the tokens. Do not write a hex value that is in `tokens.css`.
- Every page starts with `<SiteHeader current="…" />` and ends with `<SiteFooter />`. The main element has `id="content"`.
- The main action on every page is "Book a call" (`CALL_HREF`, new tab). The second is "Get in touch" (`CONTACT_HREF`).
- Motion follows scroll or touch, runs on transform and opacity, and stops for `prefers-reduced-motion`.
- Check every page at 320, 390, 768 and 1440 px: `node scripts/shot.mjs /work shots/work-320.png --width 320 --full`, then open the picture and look. `node scripts/walk.mjs /work shots/work-walk.jpg --width 390` scrolls the page and saves the frames as one sheet.

## Run

```
pnpm install
pnpm exec next dev --port 3090
pnpm typecheck
```

One dev server serves every agent working in this folder. Do not start a second one and do not run `next build` while others work here.
