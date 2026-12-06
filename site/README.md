# VMS Traders and Earth Movers: website

Next.js (App Router, static export) + Tailwind v4. No backend, no database.

- Business facts: `lib/business.ts` (single source of truth; `null` = unconfirmed and hidden)
- Photos: `lib/media.ts`; originals live in `../assets`; run `./scripts/build-media.sh` to regenerate `public/media`
- Dev: `npm run dev`   Build: `npm run build` (outputs `out/`)
- See `HANDOVER.md` for outstanding client facts, deployment and the Google Business Profile checklist.
