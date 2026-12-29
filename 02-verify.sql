-- Read only. Privilege flags for UPDATE/DELETE/TRUNCATE must all be false.
begin read only;
select relname,relrowsecurity from pg_class where oid in ('public.comments'::regclass,'public.scores'::regclass);
select status,count(*) from public.comments group by status;
select conname,convalidated,pg_get_constraintdef(oid) from pg_constraint
where conrelid in ('public.comments'::regclass,'public.scores'::regclass) and conname like 'cinema_%';
select tablename,policyname,cmd,roles,qual,with_check from pg_policies
where schemaname='public' and tablename in ('comments','scores');
select tgname,tgenabled from pg_trigger where tgrelid='public.comments'::regclass and tgname='cinema_guard';
set local role anon;
select t,has_any_column_privilege(t,'INSERT') can_submit,has_any_column_privilege(t,'UPDATE') can_update,
 has_table_privilege(t,'DELETE') can_delete,has_table_privilege(t,'TRUNCATE') can_truncate
from (values ('public.comments'),('public.scores')) as tables(t);
select has_column_privilege('public.comments','status','INSERT') can_set_status;
select count(id) visible,count(id) filter(where status<>'approved') must_be_zero from public.comments;
select count(id) visible_scores from public.scores;
rollback;
