-- Base Wrapped tables. Run once in the Supabase SQL editor.
-- Only the service role (server routes) touches these tables.

begin;

create table if not exists public.base_wrapped_cache (
  wallet text not null,
  period text not null,
  result jsonb not null,
  computed_at timestamptz not null default now(),
  primary key (wallet, period)
);

create table if not exists public.base_wrapped_lookups (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists base_wrapped_lookups_ip_created_idx
  on public.base_wrapped_lookups (ip_hash, created_at desc);

create table if not exists public.base_wrapped_usage (
  day date primary key,
  credits int not null default 0
);

alter table public.base_wrapped_cache enable row level security;
alter table public.base_wrapped_lookups enable row level security;
alter table public.base_wrapped_usage enable row level security;

revoke all on public.base_wrapped_cache from anon, authenticated;
revoke all on public.base_wrapped_lookups from anon, authenticated;
revoke all on public.base_wrapped_usage from anon, authenticated;

-- Atomic credit counter so parallel lookups never overwrite each other.
create or replace function public.base_wrapped_add_credits(p_day date, p_credits int)
returns int
language sql
security definer
set search_path = ''
as $$
  insert into public.base_wrapped_usage (day, credits)
  values (p_day, p_credits)
  on conflict (day) do update
    set credits = public.base_wrapped_usage.credits + excluded.credits
  returning credits;
$$;

revoke all on function public.base_wrapped_add_credits(date, int) from public, anon, authenticated;
grant execute on function public.base_wrapped_add_credits(date, int) to service_role;

commit;
