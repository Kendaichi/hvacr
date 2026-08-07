-- HVACR Admin — page_content table (the "edit every text" CMS layer)
-- One row per editable page; `data` holds the JSON override that is merged over
-- the in-code defaults in lib/content/registry.ts.
-- Run in Supabase SQL editor.

create table if not exists public.page_content (
  path       text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Keep updated_at fresh (touch_updated_at() is defined in setup.sql)
drop trigger if exists page_content_touch on public.page_content;
create trigger page_content_touch
before update on public.page_content
for each row execute function public.touch_updated_at();

alter table public.page_content enable row level security;

-- Public can read page content (needed to render the site)
drop policy if exists "page_content_public_read" on public.page_content;
create policy "page_content_public_read" on public.page_content
  for select using (true);

-- Only admins can write
drop policy if exists "page_content_admin_write" on public.page_content;
create policy "page_content_admin_write" on public.page_content
  for all using (public.is_admin())
  with check (public.is_admin());
