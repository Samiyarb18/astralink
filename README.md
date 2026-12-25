# AstraLink

A Persian RTL account and support portal built with Next.js App Router and Supabase.

## Local development

Requirements: Node.js 20.9+ and npm.

1. Clone the repository:
   `git clone https://github.com/Samiyarb18/astralink.git`
2. Enter the project folder:
   `cd astralink`
3. Install packages:
   `npm install`
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase project URL and publishable key to `.env.local`.
6. Start the development server:
   `npm run dev`
7. Open `http://localhost:3000`.

## Supabase setup

The account/support database foundation has already been applied to the AstraLink Supabase project. For a brand-new project only, apply the SQL migrations in `supabase/migrations/` in numeric order.

To enable phone sign-in, configure the Phone provider and an SMS provider in Supabase Auth. Until this is configured, the login page can display a provider/configuration error and no SMS will be delivered.

After creating your own account, promote the intended administrator from the Supabase SQL Editor using that account's Auth user UUID:

`update public.user_roles set role = 'admin' where user_id = 'YOUR_AUTH_USER_UUID';`

Never expose administrator access through a public signup form.

## Included in this stage

- Persian RTL landing page with responsive dark/purple styling.
- Phone OTP login and verification UI using Supabase Auth.
- Protected user dashboard, profile editing, support ticket creation, and notifications.
- Protected admin overview with basic account/support counts.
- Supabase RLS policies for profiles, roles, site settings, notifications, and support tickets/messages.

## Not included

Payment processing, wallets, subscriptions, VPN configuration or link delivery, and server provisioning are not part of this project foundation. More complete admin management, support replies, tests, and deployment configuration can be added in later stages.

## Environment and security

`.env.local` is ignored by Git. Never commit secrets.

Only use the Supabase publishable key in browser-visible environment variables. Never put a Supabase secret/service-role key in this repository or in any `NEXT_PUBLIC_*` variable.
