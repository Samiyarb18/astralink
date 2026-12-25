-- AstraLink schema. Money is bigint (toman).
create type app_role as enum ('user','admin');
create type account_status as enum ('active','suspended');
create type request_status as enum ('pending','approved','rejected');
create type tx_type as enum ('deposit','adjustment','purchase','refund');
create type ticket_status as enum ('open','answered','closed');
create type server_status as enum ('online','offline','maintenance');

create table profiles(id uuid primary key references auth.users on delete cascade, phone text, full_name text check (char_length(full_name)<=80),
  status account_status not null default 'active', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table user_roles(user_id uuid primary key references profiles on delete cascade, role app_role not null default 'user', created_at timestamptz not null default now());
create table wallets(user_id uuid primary key references profiles, balance bigint not null default 0 check (balance>=0), updated_at timestamptz not null default now());
create table payment_requests(id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles, amount bigint not null check (amount between 10000 and 500000000),
  payment_reference text not null unique check (char_length(payment_reference) between 4 and 100), status request_status not null default 'pending',
  reviewed_by uuid references profiles, review_note text, reviewed_at timestamptz, created_at timestamptz not null default now());
create table transactions(id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles, type tx_type not null, amount bigint not null check (amount<>0),
  balance_after bigint not null, request_id uuid unique references payment_requests, idempotency_key uuid unique, reason text, created_by uuid references profiles, created_at timestamptz not null default now());
create table site_settings(key text primary key, value jsonb not null, is_public boolean not null default true, updated_at timestamptz not null default now());
create table servers(id uuid primary key default gen_random_uuid(), name text not null, location text, description text, status server_status not null default 'online',
  is_visible boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table products(id uuid primary key default gen_random_uuid(), title text not null, description text, is_active boolean not null default true, sort_order int not null default 0, created_at timestamptz not null default now());
create table product_plans(id uuid primary key default gen_random_uuid(), product_id uuid not null references products on delete cascade, title text not null,
  price bigint not null check (price>=0), is_active boolean not null default true, sort_order int not null default 0, created_at timestamptz not null default now());
create table notifications(id uuid primary key default gen_random_uuid(), user_id uuid references profiles on delete cascade, title text not null, body text not null, created_at timestamptz not null default now());
create table support_tickets(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles, subject text not null check (char_length(subject) between 3 and 150),
  status ticket_status not null default 'open', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table support_messages(id uuid primary key default gen_random_uuid(), ticket_id uuid not null references support_tickets on delete cascade, sender_id uuid not null default auth.uid() references profiles,
  body text not null check (char_length(body) between 1 and 4000), created_at timestamptz not null default now());
create table activity_logs(id bigint generated always as identity primary key, actor_id uuid, action text not null, details jsonb not null default '{}', created_at timestamptz not null default now());

create index on transactions(user_id, created_at desc);
create index on payment_requests(status, created_at desc);
create index on payment_requests(user_id);
create index on notifications(user_id, created_at desc);
create index on support_tickets(user_id);
create index on support_messages(ticket_id, created_at);
create index on product_plans(product_id);

create function is_active() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from profiles where id=auth.uid() and status='active') $$;
create function is_admin() returns boolean language sql stable security definer set search_path=public as
$$ select is_active() and exists(select 1 from user_roles where user_id=auth.uid() and role='admin') $$;

create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into profiles(id,phone) values(new.id,new.phone);
  insert into user_roles(user_id) values(new.id);
  insert into wallets(user_id) values(new.id);
  return new;
end $$;
create trigger on_auth_user after insert on auth.users for each row execute function handle_new_user();

create function touch() returns trigger language plpgsql as $$ begin new.updated_at=now(); return new; end $$;
do $$ declare t text; begin
  foreach t in array array['profiles','wallets','site_settings','servers','support_tickets'] loop
    execute format('create trigger touch before update on %I for each row execute function touch()',t);
  end loop;
end $$;

create function log_admin() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into activity_logs(actor_id,action,details) values(auth.uid(), tg_op||' '||tg_table_name, to_jsonb(coalesce(new,old)));
  return coalesce(new,old);
end $$;
do $$ declare t text; begin
  foreach t in array array['site_settings','servers','products','product_plans','notifications'] loop
    execute format('create trigger audit after insert or update or delete on %I for each row execute function log_admin()',t);
  end loop;
end $$;

-- Row Level Security
do $$ declare t text; begin
  foreach t in array array['profiles','user_roles','wallets','payment_requests','transactions','site_settings','servers','products','product_plans','notifications','support_tickets','support_messages','activity_logs'] loop
    execute format('alter table %I enable row level security',t);
  end loop;
  foreach t in array array['site_settings','servers','products','product_plans','notifications'] loop
    execute format('create policy admin_all on %I for all to authenticated using (is_admin()) with check (is_admin())',t);
  end loop;
end $$;
create policy read on profiles for select using (id=auth.uid() or is_admin());
create policy edit on profiles for update using (id=auth.uid() and is_active()) with check (id=auth.uid());
create policy read on user_roles for select using (user_id=auth.uid() or is_admin());
create policy read on wallets for select using (user_id=auth.uid() or is_admin());
create policy read on payment_requests for select using (user_id=auth.uid() or is_admin());
create policy read on transactions for select using (user_id=auth.uid() or is_admin());
create policy read on activity_logs for select using (is_admin());
create policy read on site_settings for select using (is_public);
create policy read on servers for select using (is_visible);
create policy read on products for select using (is_active);
create policy read on product_plans for select using (is_active and exists(select 1 from products p where p.id=product_id and p.is_active));
create policy read on notifications for select to authenticated using (user_id is null or user_id=auth.uid());
create policy read on support_tickets for select using (user_id=auth.uid() or is_admin());
create policy open on support_tickets for insert with check (user_id=auth.uid() and status='open' and is_active());
create policy manage on support_tickets for update using (is_admin()) with check (is_admin());
create policy read on support_messages for select using (exists(select 1 from support_tickets t where t.id=ticket_id and (t.user_id=auth.uid() or is_admin())));
create policy send on support_messages for insert with check (sender_id=auth.uid() and is_active() and
  exists(select 1 from support_tickets t where t.id=ticket_id and (is_admin() or (t.user_id=auth.uid() and t.status<>'closed'))));

-- Money and roles change only through the functions below
revoke insert,update,delete on wallets,transactions,payment_requests,activity_logs,user_roles from anon,authenticated;
revoke insert,update,delete on profiles from anon,authenticated;
grant update(full_name) on profiles to authenticated;

create function create_deposit(p_amount bigint, p_reference text) returns uuid language plpgsql security definer set search_path=public as $$
declare v_id uuid; begin
  if not is_active() then raise exception 'not allowed'; end if;
  insert into payment_requests(user_id,amount,payment_reference) values(auth.uid(),p_amount,trim(p_reference)) returning id into v_id;
  return v_id;
end $$;

create function review_deposit(p_id uuid, p_approve boolean, p_note text default null) returns void language plpgsql security definer set search_path=public as $$
declare r payment_requests; v_bal bigint; begin
  if not is_admin() or p_approve is null then raise exception 'not allowed'; end if;
  select * into r from payment_requests where id=p_id for update;
  if not found or r.status<>'pending' then raise exception 'already processed or missing'; end if;
  if r.user_id=auth.uid() then raise exception 'cannot review own request'; end if;
  update payment_requests set status=case when p_approve then 'approved'::request_status else 'rejected' end,
    reviewed_by=auth.uid(), reviewed_at=now(), review_note=p_note where id=p_id;
  if p_approve then
    update wallets set balance=balance+r.amount where user_id=r.user_id returning balance into v_bal;
    insert into transactions(user_id,type,amount,balance_after,request_id,created_by) values(r.user_id,'deposit',r.amount,v_bal,r.id,auth.uid());
  end if;
  insert into activity_logs(actor_id,action,details) values(auth.uid(),'review_deposit',jsonb_build_object('request',p_id,'approved',p_approve));
end $$;

create function admin_adjust(p_user uuid, p_amount bigint, p_reason text, p_key uuid, p_type tx_type default 'adjustment') returns void language plpgsql security definer set search_path=public as $$
declare v_bal bigint; begin
  if not is_admin() then raise exception 'not allowed'; end if;
  if p_key is null or coalesce(char_length(trim(p_reason)),0)<3 or p_type not in ('adjustment','refund') or (p_type='refund' and p_amount<0) then raise exception 'invalid input'; end if;
  update wallets set balance=balance+p_amount where user_id=p_user returning balance into v_bal;
  if not found then raise exception 'wallet not found'; end if;
  -- a repeated key fails here and rolls back the balance change
  insert into transactions(user_id,type,amount,balance_after,idempotency_key,reason,created_by) values(p_user,p_type,p_amount,v_bal,p_key,p_reason,auth.uid());
  insert into activity_logs(actor_id,action,details) values(auth.uid(),'admin_adjust',jsonb_build_object('user',p_user,'amount',p_amount,'reason',p_reason));
end $$;

create function admin_set_status(p_user uuid, p_status account_status) returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_admin() or p_user=auth.uid() then raise exception 'not allowed'; end if;
  update profiles set status=p_status where id=p_user;
  insert into activity_logs(actor_id,action,details) values(auth.uid(),'set_status',jsonb_build_object('user',p_user,'status',p_status));
end $$;

revoke execute on function create_deposit, review_deposit, admin_adjust, admin_set_status from public, anon;
grant execute on function create_deposit, review_deposit, admin_adjust, admin_set_status to authenticated;

insert into site_settings(key,value) values
 ('brand','{"name":"AstraLink","logo":null}'),
 ('theme','{"primary":"#8B5CF6","secondary":"#A78BFA","background":"#09090F","card":"#15151F"}'),
 ('general','{"maintenance":false,"registration":true}');
insert into storage.buckets(id,name,public) values('branding','branding',true);
create policy branding_admin on storage.objects for all to authenticated using (bucket_id='branding' and public.is_admin()) with check (bucket_id='branding' and public.is_admin());
