-- Emergency containment, not a destructive down migration. Leave approved reads and scores intact.
begin;
revoke insert(name,content) on public.comments from anon;
drop policy if exists cinema_submit on public.comments;
notify pgrst,'reload schema';
commit;
