-- Run in the Supabase SQL editor for the site's project.
-- No service-role key is required by the application.
create table if not exists public.member_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('comparison', 'shortlist', 'alert')),
  title text not null check (char_length(title) between 1 and 160),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 16000),
  created_at timestamptz not null default now()
);
create index if not exists member_items_owner_idx on public.member_items (user_id, created_at desc);
create unique index if not exists member_alert_unique on public.member_items (user_id, (payload->>'program')) where kind = 'alert';
alter table public.member_items enable row level security;
revoke all on public.member_items from anon, public;
grant select, insert, update, delete on public.member_items to authenticated;
drop policy if exists member_items_select on public.member_items;
create policy member_items_select on public.member_items for select to authenticated using ((select auth.uid()) = user_id and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');
drop policy if exists member_items_insert on public.member_items;
create policy member_items_insert on public.member_items for insert to authenticated with check ((select auth.uid()) = user_id and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');
drop policy if exists member_items_update on public.member_items;
create policy member_items_update on public.member_items for update to authenticated using ((select auth.uid()) = user_id and ((select auth.jwt())->>'is_anonymous') is distinct from 'true') with check ((select auth.uid()) = user_id and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');
drop policy if exists member_items_delete on public.member_items;
create policy member_items_delete on public.member_items for delete to authenticated using ((select auth.uid()) = user_id and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');

-- Private workbook bucket. The object is uploaded by an administrator, never via an account.
insert into storage.buckets (id, name, public)
values ('member-downloads', 'member-downloads', false)
on conflict (id) do update set public = false;
drop policy if exists member_model_read on storage.objects;
create policy member_model_read on storage.objects for select to authenticated
using (bucket_id = 'member-downloads' and name = 'Anito_Cel_Cilta_Cel_2027_2030_Sales_Model.xlsx' and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');
