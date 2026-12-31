-- Optional Supabase table for storing portfolio contact inquiries.
-- Run this in your Supabase SQL Editor when enabling SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 160),
  subject text not null check (char_length(subject) between 2 and 160),
  message text not null check (char_length(message) between 8 and 3000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Keep private inquiries unreadable from anonymous client browsers;
-- inserts are handled server-side by /api/contact using SUPABASE_SERVICE_ROLE_KEY.
revoke all on table public.contact_messages from anon, authenticated;
