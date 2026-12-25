-- Reduce duplicate permissive policies and add a supporting index.
drop policy notifications_admin_manage on public.notifications;
create policy notifications_admin_insert on public.notifications
for insert to authenticated with check ((select private.is_admin()));
create policy notifications_admin_update on public.notifications
for update to authenticated using ((select private.is_admin()))
with check ((select private.is_admin()));
create policy notifications_admin_delete on public.notifications
for delete to authenticated using ((select private.is_admin()));

drop policy settings_admin_manage on public.site_settings;
drop policy settings_public_read on public.site_settings;
create policy settings_read on public.site_settings
for select to anon, authenticated
using (is_public = true or (select private.is_admin()));
create policy settings_admin_insert on public.site_settings
for insert to authenticated with check ((select private.is_admin()));
create policy settings_admin_update on public.site_settings
for update to authenticated using ((select private.is_admin()))
with check ((select private.is_admin()));
create policy settings_admin_delete on public.site_settings
for delete to authenticated using ((select private.is_admin()));

create index if not exists support_messages_sender_created_idx
on public.support_messages(sender_id, created_at desc);
