-- Base Pulse daily snapshots. Paste into the Supabase SQL editor and run once.
create table if not exists public.pulse_snapshots (
  metric_id text not null,
  day date not null,
  value numeric not null,
  captured_at timestamptz not null default now(),
  primary key (metric_id, day)
);

-- No policies on purpose: only the service role, which bypasses RLS, reads and writes this table.
alter table public.pulse_snapshots enable row level security;
