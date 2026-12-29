-- Run as postgres only after reviewing 00-audit.sql, policies and a restorable backup.
begin;
set local lock_timeout='5s';
set local statement_timeout='45s';
lock table public.comments, public.scores in access exclusive mode;
-- A private, one-time snapshot of pre-migration data; never exposed to Data API roles.
create schema if not exists cinema_internal;
revoke all on schema cinema_internal from public,anon,authenticated;
create table if not exists cinema_internal.comments_before_moderation as select * from public.comments;
create table if not exists cinema_internal.scores_before_moderation as select * from public.scores;
revoke all on cinema_internal.comments_before_moderation, cinema_internal.scores_before_moderation from public,anon,authenticated;
-- Preserve existing rows exactly once. A rerun never promotes pending/rejected.
alter table public.comments add column if not exists status text not null default 'approved';
alter table public.comments alter column status set default 'pending',alter column status set not null;
alter table public.comments drop constraint if exists cinema_status,
 drop constraint if exists cinema_comment_input,
 add constraint cinema_status check(status in ('pending','approved','rejected')),
 add constraint cinema_comment_input check(
  name is not null and length(name) between 1 and 20 and name ~ '[^[:space:]]'
  and content is not null and length(content) between 1 and 200 and content ~ '[^[:space:]]'
 ) not valid;
-- NOT VALID keeps historical outliers but checks all new rows.
alter table public.scores drop constraint if exists cinema_game_input,
 add constraint cinema_game_input check(
 name is not null and length(name) between 1 and 12 and name ~ '[^[:space:]]'
 and distance is not null and distance between 0 and 99999 and distance=trunc(distance::numeric)
 and score is not null and score between 0 and 999999 and score=trunc(score::numeric)
 and lines is not null and lines between 0 and 1000000 and lines=trunc(lines::numeric)
 and version is not null and version in ('v3','pig')) not valid;
create index if not exists cinema_feed on public.comments(status,created_at desc);
create index if not exists cinema_recent on public.comments(created_at desc);
-- Private trigger, never an RPC. Must be owned by postgres with RLS bypass.
create schema if not exists cinema_internal;
revoke all on schema cinema_internal from public,anon,authenticated;
create or replace function cinema_internal.guard_submission()
returns trigger language plpgsql volatile security definer set search_path=pg_catalog as $guard$
declare t timestamptz; normalized text;
begin
 if new.status is distinct from 'pending' then
   raise exception 'pending required' using errcode='42501';
 end if;
 if length(new.name)>20 or length(new.content)>200 then
   raise exception 'input too long' using errcode='23514';
 end if;
 if (select count(*) from regexp_matches(new.name||' '||new.content,'https?://|www[.]','gi'))>1 then
   raise exception 'too many links' using errcode='23514';
 end if;
 if not pg_try_advisory_xact_lock(173031,79011) then
   raise exception 'please retry later' using errcode='P0001';
 end if;
 t:=clock_timestamp();
 new.created_at:=t;
 normalized:=lower(regexp_replace(new.content,'[[:space:]]+','','g'));
 if exists(select 1 from public.comments where status='pending' offset 99)
 or exists(select 1 from public.comments where created_at>=t-interval '60 seconds' offset 9)
 or exists(select 1 from public.comments where created_at>=t-interval '24 hours'
   and lower(regexp_replace(content,'[[:space:]]+','','g'))=normalized) then
   raise exception 'submission limit reached' using errcode='P0001';
 end if;
 return new;
end $guard$;
revoke all on function cinema_internal.guard_submission() from public,anon,authenticated;
drop trigger if exists cinema_guard on public.comments;
create trigger cinema_guard before insert on public.comments for each row execute function cinema_internal.guard_submission();

-- Replace API policies on these two tables only. Abort on unrelated custom roles.
do $acl$
declare r record; tab text; cols text; seq_name text;
begin
 for r in select * from pg_policies where schemaname='public' and tablename in ('comments','scores')
 loop
  if not (r.roles <@ array['public','anon','authenticated']::name[]) then
   raise exception 'Review custom policies before migration';
  end if;
  execute format('drop policy %I on public.%I',r.policyname,r.tablename);
 end loop;
 foreach tab in array array['comments','scores'] loop
  execute format('alter table public.%I enable row level security',tab);
  execute format('revoke all on public.%I from public,anon,authenticated',tab);
  select string_agg(quote_ident(attname),',') into cols from pg_attribute
   where attrelid=('public.'||tab)::regclass and attnum>0 and not attisdropped;
  execute format('revoke all (%s) on public.%I from public,anon,authenticated',cols,tab);
  seq_name:=pg_get_serial_sequence('public.'||tab,'id');
  if seq_name is not null then
   execute format('revoke all on sequence %s from public,anon,authenticated',seq_name);
   if exists(select 1 from information_schema.columns where table_schema='public' and table_name=tab
     and column_name='id' and is_identity='NO') then
    execute format('grant usage on sequence %s to anon',seq_name);
   end if;
  end if;
 end loop;
end $acl$;
grant select(id,name,content,status,created_at),insert(name,content) on public.comments to anon;
grant select(id,name,distance,score,lines,version,created_at),insert(name,distance,score,lines,version) on public.scores to anon;
create policy cinema_visible on public.comments for select to anon using(status='approved');
create policy cinema_submit on public.comments for insert to anon with check(status='pending');
create policy cinema_board on public.scores for select to anon using(true);
create policy cinema_play on public.scores for insert to anon with check(version in ('v3','pig'));
notify pgrst,'reload schema';
commit;
