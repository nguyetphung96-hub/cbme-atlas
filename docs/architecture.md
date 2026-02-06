# Architecture (short)

- Presentation: Next.js App Router
- Application/API: Next.js route handlers (`app/api/*`) call domain modules (`modules/*`)
- Data: Supabase Postgres + RLS, Supabase Storage

Keep business logic out of UI and API routes as much as possible.
