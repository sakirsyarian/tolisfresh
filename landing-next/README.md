# Landing Next.js + Waitlist (MVP)

Conversion-focused landing page for an AI WhatsApp chatbot (UMKM) with a "Join Waitlist" CTA. Built with Next.js (App Router), TypeScript, Tailwind, Prisma, and Postgres (Neon). GA4 optional.

## Features
- Landing sections (hero, problems, solution, features, control & monitoring, ROI, audience, how it works, pricing teaser, testimonials placeholder, FAQ, final CTA)
- Waitlist form with fields: email (required), name, business_name, category, chats_per_day, whatsapp, notes, consent
- Tracking: auto-capture UTM (source/medium/campaign) and referrer; IP captured server-side
- API: `POST /api/waitlist` with Zod validation, honeypot, per-IP throttle, upsert by email; Indonesian responses
- Database: Prisma (Postgres/Neon). Migrations included. For local without DB, the API gracefully falls back to a local JSON file `.data/waitlist.json` so you can still test the flow
- SEO: basic metadata, OG tags, and a fallback SVG favicon
- Analytics: GA4 is injected if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set

## Getting started

1) Install dependencies

- with pnpm: `pnpm i`
- with npm: `npm i`

2) Copy env

```
cp .env.example .env
```

3) Configure database (recommended: Neon Postgres)

- Create a Neon project and get the connection string
- Set `DATABASE_URL` in `.env`

4) Run Prisma migrations

- Generate client: `npm run prisma:generate`
- Apply migrations (prod/CI): `npm run prisma:migrate`
- For local dev (creates new migration if needed): `npm run prisma:dev`

5) Dev server

```
npm run dev
# open http://localhost:3001
```

If `DATABASE_URL` is empty during local development, submissions will be saved to `.data/waitlist.json` as a simple fallback. In production, always set `DATABASE_URL`.

## Environment variables

- `NEXT_PUBLIC_SITE_URL` — absolute base URL (e.g., `https://yourdomain.com`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — GA4 Measurement ID (optional)
- `DATABASE_URL` — Postgres connection string (required in prod). Example: `postgres://user:pass@host/db?sslmode=require`

## API

`POST /api/waitlist`

Request body (JSON):
- `email` (required)
- `name`, `business_name`, `category` (fashion|skincare|fnb|other), `chats_per_day`, `whatsapp`, `notes`, `consent` (boolean)
- auto-populated: `utm_source`, `utm_medium`, `utm_campaign`, `referrer`

Responses (Indonesian):
- Success new: `Terima kasih! Kamu berhasil masuk waitlist. Kami akan hubungi saat siap.`
- Already registered: `Kamu sudah terdaftar. Kami akan kabari saat siap.`
- Rate limited: `Terlalu cepat. Coba lagi beberapa detik ya.`
- Invalid: `Data tidak valid. Mohon cek kembali.`

## Deploy (Vercel)

- Create a new Vercel project pointing to `/landing-next`
- Set `DATABASE_URL` and optionally `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- Build command: `npm run build` (or `pnpm build`)
- Output: default (Next.js)

## Notes

- Prisma schema defaults to Postgres. If you prefer SQLite for local only, you can temporarily change `provider = "sqlite"` and set `DATABASE_URL=file:./dev.db`, then run `npm run prisma:dev`. Switch back to Postgres before deploying.
- The API includes a honeypot field (`website`) and a very simple in-memory IP throttle. For production, consider a durable rate-limit store (e.g., Upstash Redis).
