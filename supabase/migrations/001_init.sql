-- AstraLink neutral account and support foundation.
-- No payment, wallet, subscription, VPN configuration, or server-provisioning flows.

create schema private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text,
  full_name text check (full_name is null or char_length(full_name) <= 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index profiles_phone_unique on public.profiles(phone) where phone is not null;

create table public.user_roles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key check (char_length(key) between 1 and 100),
  value jsonb not null,
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 150),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index notifications_user_created_idx on public.notifications(user_id, created_at desc);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  subject text not null check (char_length(subject) between 3 and 150),
  status text not null default 'open' check (status in ('open','answered','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index support_tickets_user_created_idx on public.support_tickets(user_id, created_at desc);

create table public.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index support_messages_ticket_created_idx on public.support_messages(ticket_id, created_at);

create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles r
    where r.user_id = (select auth.uid()) and r.role = 'admin'
  );
$$;
revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles(id, phone) values (new.id, new.phone);
  insert into public.user_roles(user_id) values (new.id);
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
for each row execute function private.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
revoke all on function public.set_updated_at() from public, anon, authenticated;
create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();
create trigger support_tickets_updated_at before update on public.support_tickets
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.site_settings enable row level security;
alter table public.notifications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;

create policy profiles_select_own_or_admin on public.profiles
for select to authenticated using (id = (select auth.uid()) or (select private.is_admin()));
create policy profiles_update_own on public.profiles
for update to authenticated using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy roles_select_own_or_admin on public.user_roles
for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy settings_public_read on public.site_settings
for select to anon, authenticated using (is_public = true);
create policy settings_admin_manage on public.site_settings
for all to authenticated using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy notifications_read_visible on public.notifications
for select to authenticated
using (user_id is null or user_id = (select auth.uid()) or (select private.is_admin()));
create policy notifications_admin_manage on public.notifications
for all to authenticated using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy tickets_read_owner_or_admin on public.support_tickets
for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy tickets_create_own on public.support_tickets
for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'open');
create policy tickets_admin_update on public.support_tickets
for update to authenticated using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy messages_read_ticket_access on public.support_messages
for select to authenticated using (
  exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id
      and (t.user_id = (select auth.uid()) or (select private.is_admin()))
  )
);
create policy messages_create_ticket_access on public.support_messages
for insert to authenticated with check (
  sender_id = (select auth.uid())
  and exists (
    select 1 from public.support_tickets t
    where t.id = ticket_id and t.status <> 'closed'
      and (t.user_id = (select auth.uid()) or (select private.is_admin()))
  )
);

grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant select on public.notifications to authenticated;
grant insert, update, delete on public.notifications to authenticated;
grant select, insert, update on public.support_tickets to authenticated;
grant select, insert on public.support_messages to authenticated;

insert into public.site_settings(key, value, is_public) values
  ('brand', '{"name":"AstraLink","logo":null}', true),
  ('theme', '{"primary":"#8B5CF6","secondary":"#A78BFA","background":"#09090F","card":"#15151F"}', true),
  ('general', '{"maintenance":false,"registration":true}', true);

insert into storage.buckets(id, name, public)
values ('branding', 'branding', true);
create policy branding_admin_manage on storage.objects
for all to authenticated
using (bucket_id = 'branding' and (select private.is_admin()))
with check (bucket_id = 'branding' and (select private.is_admin()));
