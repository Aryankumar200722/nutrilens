-- NutriLens public website: launch waitlist
-- Run this in the Supabase SQL Editor before enabling the waitlist API.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  source text not null default 'website',
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- No public SELECT/INSERT policies are intentionally created.
-- The website API writes using SUPABASE_SERVICE_ROLE_KEY on the server only.
-- Never expose the service-role key in NEXT_PUBLIC_* variables or browser code.

create index if not exists waitlist_created_at_idx
  on public.waitlist (created_at desc);
