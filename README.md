# PULSE V3.1 — Build Momentum

PULSE V3.1 restores the V2 experience while keeping V3's cloud backend: goals, full task creation/editing, priorities, categories, XP, streaks, random consistency target, focus sprint, No-Mood Protocol, motivational quotes, history, Supabase Auth and per-user RLS.

## Deploy
1. In the existing Supabase `pulse` project, run `supabase/schema.sql` in SQL Editor. It is safe to re-run and adds the V3.1 task fields if they are missing.
2. Push this folder to the same GitHub repository connected to Vercel.
3. In Vercel set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` using the existing Supabase project.
4. Deploy. Do not expose a secret/service-role key.

## Local
Copy `.env.example` to `.env.local`, fill the two public Supabase values, then run `npm install` and `npm run dev`.
