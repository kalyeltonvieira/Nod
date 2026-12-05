-- ============================================================
-- NOD — Database Schema (Production Ready)
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  bio text check (char_length(bio) <= 80),
  accent_color text default 'neutral',
  show_count boolean default true,
  created_at timestamptz default now() not null,

  constraint username_length check (char_length(username) >= 2 and char_length(username) <= 30),
  constraint username_format check (username ~ '^[a-z0-9_]+$')
);

-- Add new columns if table already exists
alter table public.profiles 
  add column if not exists bio text check (char_length(bio) <= 80),
  add column if not exists accent_color text default 'neutral',
  add column if not exists show_count boolean default true;

create index if not exists profiles_username_idx on public.profiles (username);

alter table public.profiles enable row level security;

-- Policies for profiles
drop policy if exists "Anyone can read profiles" on public.profiles;
create policy "Anyone can read profiles"
  on public.profiles for select
  using (true);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);


-- 2. NODS TABLE
create table if not exists public.nods (
  id uuid default gen_random_uuid() primary key,
  recipient_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz default now() not null
);

create index if not exists nods_recipient_idx on public.nods (recipient_id, created_at desc);

alter table public.nods enable row level security;

-- Policies for nods
drop policy if exists "Anyone can send a nod" on public.nods;
create policy "Anyone can send a nod"
  on public.nods for insert
  with check (true);

drop policy if exists "Owner can read their nods" on public.nods;
create policy "Owner can read their nods"
  on public.nods for select
  using (recipient_id = auth.uid());


-- 3. REALTIME PUBLICATION
do $$
begin
  if not exists (
    select 1 from pg_publication_tables 
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'nods'
  ) then
    alter publication supabase_realtime add table public.nods;
  end if;
exception
  when undefined_object then null;
end $$;


-- 4. AUTO-CREATE PROFILE ON SIGNUP TRIGGER
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if new.raw_user_meta_data ->> 'username' is not null then
    insert into public.profiles (id, username)
    values (new.id, lower(trim(new.raw_user_meta_data ->> 'username')))
    on conflict (id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
