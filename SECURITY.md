# PULSE V3.1 Security

- Supabase Auth handles identity and sessions.
- Public client code uses only the Supabase URL and publishable key.
- Never put a Supabase secret/service-role key in client code or `NEXT_PUBLIC_*` variables.
- RLS is enabled on profiles, goals and tasks; authenticated users can access only rows owned by `auth.uid()`.
- No productivity data is stored in localStorage.
- `.env.local` is ignored by Git.
- Email confirmation redirects should be configured in Supabase Authentication → URL Configuration to the production Vercel URL.
