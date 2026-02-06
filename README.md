# CBME Atlas — GitHub Skeleton (JS)

This is a **JavaScript-only** starter scaffold for your CBME Atlas architecture:
- Next.js (App Router)
- Supabase (Postgres + RLS)
- Modular domain structure (`modules/*`)
- Thin API routes (`app/api/*`)
- Server helpers (`server/*`)
- Docs & DB folders for migrations/policies

## 1) Quick start

```bash
# 1) install
npm install

# 2) create env
cp .env.example .env.local

# 3) run
npm run dev
```

Open http://localhost:3000

## 2) What to edit first (recommended)

1. `server/db/supabase.js` — wire up Supabase clients
2. `db/migrations` + `db/policies` — put your SQL here
3. `modules/*` — implement business logic
4. `app/(dashboard)/*` — build role-based screens

## 3) Repo structure

- `app/` routes and pages (role-based)
- `modules/` domain services (curriculum/assessment/surveys/feedback/analytics/ai)
- `server/` db/auth/event logs/jobs
- `db/` SQL migrations + RLS policies
- `docs/` architecture, roles matrix, prompts

## 4) Deployment

This skeleton is compatible with Vercel.
Set environment variables in Vercel dashboard (same keys as `.env.example`).

---
Generated: 2026-02-06
