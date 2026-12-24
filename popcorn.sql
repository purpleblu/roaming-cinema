-- Run once in the chosen project's SQL Editor. The owner can remove a row in Table Editor.
begin;
create table if not exists public.popcorn (
 id bigint generated always as identity primary key,
 nickname text not null check (char_length(nickname) between 1 and 20 and nickname ~ '[^[:space:]]'),
 message text not null check (char_length(message) between 1 and 240 and message ~ '[^[:space:]]'),
 created_at timestamptz not null default now()
);
alter table public.popcorn enable row level security;
revoke all on public.popcorn from public, anon, authenticated;
grant select (id, nickname, message), insert (nickname, message) on public.popcorn to anon;
drop policy if exists read_popcorn on public.popcorn;
drop policy if exists write_popcorn on public.popcorn;
create policy read_popcorn on public.popcorn for select to anon using (true);
create policy write_popcorn on public.popcorn for insert to anon with check (true);
commit;
