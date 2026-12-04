-- Tables for the three marketing sites. Run this once in Supabase:
-- Dashboard > SQL Editor > New query > paste this file > Run.
-- Then run supabase/seed.sql the same way to load the starter content.

create table if not exists public.products (
  id          bigint generated always as identity primary key,
  company     text not null check (company in ('worldcup', 'csi', 'wcp')),
  slug        text not null,
  name        text not null,
  category    text not null,
  summary     text not null default '',
  details     text not null default '',
  specs       jsonb not null default '[]'::jsonb,  -- list of {"label": ..., "value": ...}
  image_url   text,
  sort_order  int not null default 100,
  published   boolean not null default true,
  updated_at  timestamptz not null default now(),
  unique (company, slug)
);

create table if not exists public.case_studies (
  id          bigint generated always as identity primary key,
  company     text not null check (company in ('worldcup', 'csi', 'wcp')),
  slug        text not null,
  industry    text not null default '',
  title       text not null,
  body        text not null default '',
  result      text not null default '',
  sort_order  int not null default 100,
  published   boolean not null default true,
  updated_at  timestamptz not null default now(),
  unique (company, slug)
);

create table if not exists public.quote_requests (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  company       text not null check (company in ('worldcup', 'csi', 'wcp')),
  name          text not null check (char_length(name) <= 200),
  company_name  text not null default '' check (char_length(company_name) <= 200),
  contact       text not null check (char_length(contact) <= 200),
  answers       jsonb not null default '{}'::jsonb,
  message       text not null default '' check (char_length(message) <= 2000),
  page          text not null default '',
  handled       boolean not null default false
);

-- Row level security: the public websites can read published products and
-- case studies, and can add quote requests, but cannot read anyone's requests.
alter table public.products enable row level security;
alter table public.case_studies enable row level security;
alter table public.quote_requests enable row level security;

drop policy if exists "public reads published products" on public.products;
create policy "public reads published products" on public.products
  for select to anon, authenticated using (published);

drop policy if exists "public reads published case studies" on public.case_studies;
create policy "public reads published case studies" on public.case_studies
  for select to anon, authenticated using (published);

drop policy if exists "public submits quote requests" on public.quote_requests;
create policy "public submits quote requests" on public.quote_requests
  for insert to anon, authenticated with check (handled = false);
