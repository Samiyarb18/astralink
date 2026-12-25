# AstraLink (stage 1: account and support foundation)

## Setup
1. Create a Next.js app: `npx create-next-app@latest web --typescript --tailwind --app`.
2. Copy `lib/` and `.env.example` into `web/`; inside it install `@supabase/supabase-js`, `@supabase/ssr`, and `lucide-react` using your package manager.
3. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key.
4. On a new Supabase project, run `supabase/migrations/001_init.sql`, then `supabase/migrations/002_tighten_policies_and_indexes.sql`, in order.
5. After creating your account, an owner can promote the intended administrator in the Supabase SQL Editor by using that account's Auth user UUID:
   `update public.user_roles set role = 'admin' where user_id = 'YOUR_AUTH_USER_UUID';`
   Do not expose administrator access through a public signup form.

## Included
- Account profiles and role records created automatically when a Supabase Auth user is created.
- Row-level security for profiles, roles, site settings, notifications, and support tickets/messages.
- Public branding settings and a public-read branding bucket with admin-only writes.
- Supabase browser and server client helpers for Next.js.

## Not included
This foundation intentionally does not implement payment processing, wallets, subscriptions, VPN configuration or link delivery, or server provisioning. The website UI, authentication screens, support dashboard, admin UI, tests, and Cloudflare deployment are separate stages.

## Environment
Only use the Supabase publishable key in browser-visible environment variables. Never put a Supabase secret/service-role key in this repository or in any `NEXT_PUBLIC_*` variable.
