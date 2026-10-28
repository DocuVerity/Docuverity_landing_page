-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now()
);

-- 2. Certificates Table
create table if not exists public.certificates (
  id text primary key,
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  role text not null,
  type text not null,
  start_date date,
  end_date date,
  issued_at timestamptz not null default now(),
  revoked boolean not null default false
);

-- Indexes for performance
create index if not exists certificates_user_id_idx on public.certificates(user_id);
create index if not exists certificates_issued_at_idx on public.certificates(issued_at desc);

-- 3. Row Level Security
alter table public.profiles enable row level security;
alter table public.certificates enable row level security;

-- Profiles Policies
create policy "Admin can do anything on profiles"
  on public.profiles
  for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "Users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

-- Certificates Policies
create policy "Admin full access on certificates"
  on public.certificates
  for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "Members read own certificates only"
  on public.certificates
  for select
  to authenticated
  using (user_id = auth.uid());

-- 4. Public Verification Function (Security Definer)
-- Callable by anon, returns public details only without user_id or email
create or replace function public.verify_certificate(cert_id text)
returns table (
  name text,
  role text,
  type text,
  start_date date,
  end_date date,
  issued_at timestamptz,
  revoked boolean
)
language sql
security definer
set search_path = public
as $$
  select
    c.name,
    c.role,
    c.type,
    c.start_date,
    c.end_date,
    c.issued_at,
    c.revoked
  from public.certificates c
  where c.id = cert_id
  limit 1;
$$;

-- Grant execute to anon and authenticated
grant execute on function public.verify_certificate(text) to anon, authenticated;
