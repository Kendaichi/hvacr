-- HVACR Admin — site_settings table
-- Run in Supabase SQL editor.

create table if not exists public.site_settings (
  key        text primary key,
  value      text not null default '',
  updated_at timestamptz not null default now()
);

-- Keep updated_at fresh
drop trigger if exists site_settings_touch on public.site_settings;
create trigger site_settings_touch
before update on public.site_settings
for each row execute function public.touch_updated_at();

alter table public.site_settings enable row level security;

-- Public can read settings (needed for site to display contact info, etc.)
drop policy if exists "settings_public_read" on public.site_settings;
create policy "settings_public_read" on public.site_settings
  for select using (true);

-- Only admins can write
drop policy if exists "settings_admin_write" on public.site_settings;
create policy "settings_admin_write" on public.site_settings
  for all using (public.is_admin())
  with check (public.is_admin());

-- Seed default rows (safe to re-run)
insert into public.site_settings (key, value) values
  ('site_name',        'HVACR Group'),
  ('site_tagline',     ''),
  ('contact_email',    'info@hvacrgroup.com.au'),
  ('contact_phone',    '1300 227 600'),
  ('contact_address',  'Kelvin Grove, QLD 4059'),
  ('social_facebook',  ''),
  ('social_instagram', ''),
  ('social_linkedin',  ''),
  -- Footer
  ('footer_description',    'Queensland''s most trusted refrigeration and climate control group. Three specialist brands united by quality, compliance, and lasting relationships.'),
  ('footer_abn',            '43 672 578 264'),
  ('footer_copyright_name', 'HVACR Group Pty Ltd'),
  ('footer_credentials',    'ARCtick Licensed | QBCC Certified | Veteran-Owned'),
  ('footer_quick_links',    '[{"label":"Home","href":"/"},{"label":"About Us","href":"/about"},{"label":"Our Brands","href":"/brands"},{"label":"Careers","href":"/careers"},{"label":"Contact Us","href":"/contact"}]'),
  ('footer_brands_heading', 'Our Brands'),
  ('footer_brands_links',   '[{"label":"Acro Refrigeration","href":"https://acrorefrigeration.com.au"},{"label":"Shelair","href":"https://shelair.com.au"},{"label":"Koolacube","href":"https://koolacube.com.au"}]')
on conflict (key) do nothing;
