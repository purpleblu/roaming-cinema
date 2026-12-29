-- Only SELECT. Save the results privately before any change.
select c.relname,c.relrowsecurity as rls,c.relforcerowsecurity as forced,
 pg_get_userbyid(c.relowner) as owner,
 has_table_privilege('anon',c.oid,'SELECT') as anon_read,
 has_table_privilege('anon',c.oid,'INSERT') as anon_insert,
 has_table_privilege('anon',c.oid,'UPDATE') as anon_update,
 has_table_privilege('anon',c.oid,'DELETE') as anon_delete,
 has_table_privilege('anon',c.oid,'TRUNCATE') as anon_truncate
from pg_class c where c.oid in ('public.comments'::regclass,'public.scores'::regclass);
select table_name,column_name,data_type,is_nullable,is_identity,
 column_default is not null as has_default,
 has_column_privilege('anon','public.'||table_name,column_name,'SELECT') as readable,
 has_column_privilege('anon','public.'||table_name,column_name,'INSERT') as writable,
 has_column_privilege('anon','public.'||table_name,column_name,'UPDATE') as editable
from information_schema.columns where table_schema='public' and table_name in ('comments','scores');
select tablename,policyname,permissive,roles,cmd,qual,with_check from pg_policies
where schemaname='public' and tablename in ('comments','scores');
select conrelid::regclass,conname,pg_get_constraintdef(oid) from pg_constraint
where conrelid in ('public.comments'::regclass,'public.scores'::regclass);
select tgrelid::regclass,tgname,tgenabled,tgfoid::regprocedure from pg_trigger where not tgisinternal
and tgrelid in ('public.comments'::regclass,'public.scores'::regclass);
select table_name,grantee,privilege_type from information_schema.table_privileges
where table_schema='public' and table_name in ('comments','scores');
select table_name,column_name,grantee,privilege_type from information_schema.column_privileges
where table_schema='public' and table_name in ('comments','scores');
select view_schema,view_name,table_name from information_schema.view_table_usage
where table_schema='public' and table_name in ('comments','scores');
select n.nspname,p.proname from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.prosecdef and has_function_privilege('anon',p.oid,'execute');
select count(*) as existing_comments,max(length(name)) as max_name,max(length(content)) as max_body from public.comments;
select version,count(*),max(length(name)),min(distance),max(distance),min(score),max(score),min(lines),max(lines) from public.scores group by version;
