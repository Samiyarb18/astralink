# AstraLink (stage 1: database and Supabase connection)

## Setup
1. Create a Next.js app: `npx create-next-app@latest web --typescript --tailwind --app`.
2. Copy `lib/` and `.env.example` into `web/`; inside it run `npm i @supabase/supabase-js @supabase/ssr lucide-react`.
3. Copy `.env.example` to `.env.local` and fill in the two public client settings.
4. In Supabase, review and run `supabase/migrations/001_init.sql` once on a new project.
5. After your first sign-up, promote your own account to admin from the SQL Editor using your verified phone number.

## Included in this stage
- Initial database schema, row-level security policies, wallet ledger functions, support tables, site settings, and branding storage bucket.
- Supabase browser and server client helpers for Next.js.

## Not included yet
Phone OTP screens, public pages, dashboard UI, wallet screens, admin panel, dynamic settings UI, tests, and Cloudflare deployment.

## Environment
Only use a Supabase publishable key in browser-visible environment variables. Never put a Supabase secret/service-role key in this repository or in any `NEXT_PUBLIC_*` variable.