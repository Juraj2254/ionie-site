# ionie-site

ionie.io. Next.js 16 (App Router, TypeScript), a faithful port of the frozen Swarm Studio design
(owner-2 @ `2889dbf`). Tailwind v4 stays in the toolchain without preflight; the design ships its own CSS.

Status: **feature branch** (`feat/scaffold`). Never merge to `main` or deploy to production without
Juraj's explicit go-live OK.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build && pnpm start
pnpm test:nav     # nav.ts drives header, phone panel and footer (AC-28/29)
```

- Pages: `src/app/{page,usluge,reference,kontakt,privatnost,blog}`. Markup and strings are verbatim from the
  design (converted to JSX); change copy only with the design/copy owners.
- Blog: Markdown files in `content/blog/*.md`, automatically listed at `/blog` and rendered at `/blog/[slug]`.
  Drafts use `draft: true` and `noindex: true`; only published posts enter the sitemap. See `docs/blog-spec.md`.
- CSS: `src/styles/design/` (`site.css` holds the brand tokens and shared system; one file per page).
  The only edit is the font `src` (woff2 built from the same Mona Sans variable TTF).
- Scripts: `public/assets/motion.js` (all pages, via `next/script`), `public/assets/form.js` (home,
  /kontakt), plus `public/{reference,kontakt,privatnost}/*.js`. The `html.js` reveal gate is an inline
  script in `<head>` (`src/app/layout.tsx`).
- Nav: one config, `src/config/nav.ts`, drives the header bar, the full-screen phone panel and the footer.
- Head tags, sitemap, robots: `src/config/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`.
  Everything is `noindex, nofollow` unless `VERCEL_ENV=production`.
- Contact form: design markup + `form.js` -> `POST /api/kontakt` (FormData or JSON; `consent` -> `privola`;
  honeypot `web_stranica`; fill time `elapsedMs` >= 3 s) -> Brevo transactional e-mail (`src/lib/brevo.ts`).
  Env vars in `.env.example`; without them the endpoint answers 503 and the form shows its error state.
- Old static URLs redirect: `/privatnost.html`, `/index.html`, `/*/index.html`, and trailing slashes.
