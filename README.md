# ionie-site

ionie studio site (ionie.io). Next.js (App Router, TypeScript) + Tailwind v4 + shadcn/ui (radix-nova).

Status: **scaffold** on `feat/scaffold`. Design (Swarm Studio G2 winner) and copy are ported later. Never merge to `main` or deploy to production without Juraj's explicit go-live OK (brief §7).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build
```

- Brand tokens: `src/styles/tokens.css` (copy of brand book `05-book/tokens.css`), mapped to Tailwind/shadcn in `src/app/globals.css`. No hex values elsewhere.
- Font: Mona Sans, self-hosted via `next/font/local` (`src/app/fonts.ts`).
- Nav: one config, `src/config/nav.ts`, drives header, mobile menu and footer.
- Contact form: `src/components/contact/contact-form.tsx` -> `POST /api/kontakt` -> Brevo transactional e-mail (`src/lib/brevo.ts`). Env vars in `.env.example`; without them the endpoint answers 503 and the form shows its error state.
