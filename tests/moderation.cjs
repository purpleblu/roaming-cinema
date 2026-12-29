/* Isolated PGlite only. Run from repository root with @electric-sql/pglite installed. */
const {PGlite}=require('@electric-sql/pglite');
const db=new PGlite(),fs=require('fs'),assert=require('node:assert/strict');
const run=s=>db.exec(s),file=n=>run(fs.readFileSync(n+'.sql','utf8'));
const migrate=()=>file('01-migrate');
async function deny(s,code){let err;try{await run(s)}catch(e){err=e.code}assert.equal(err,code,s)}
async function count(n){assert.equal((await db.query('select count(id)::int n from comments')).rows[0].n,n)}
(async()=>{
await run(`create role anon;create role authenticated;
create table comments(id bigserial primary key,name text not null,content text not null,created_at timestamptz default now());
create table scores(id bigint generated always as identity primary key,name text,distance integer,score bigint,lines integer,version text,created_at timestamptz default now());
insert into comments(name,content) values ('old','approved old');
grant all on comments,scores to anon;grant update(name) on comments to anon;
create policy old on comments using(true) with check(true);`);
await file('00-audit');await migrate();
const asAnon='set role anon;',ins="insert into comments(name,content) values ('a','test')";
await run(asAnon+ins);await count(1);
await deny(ins,'P0001');
await deny("insert into comments(name,content,status) values ('a','x','approved')",'42501')
for(let t of ['comments','scores']){
await deny('update '+t+" set name='a'",'42501');await deny('delete from '+t,'42501')
}
for(const pair of ["'a',repeat('x',201)","repeat('a',21),'b'","'a','  '","'a','https://a https://b'"])await deny("insert into comments(name,content) values ("+pair+")",'23514');
const score="insert into scores(name,distance,score,lines,version) values ";
await run(score+"('a',2,3,4,'v3'),('a',2,3,4,'pig');select * from scores");
for(const row of ["'a',100000,1,1,'pig'","'a',-1,1,1,'v3'","'a',1,1,1,'v4'","'a',1,1000000,1,'v3'","'a',1,1,1000001,'v3'","repeat('a',13),1,1,1,'v3'"])await deny(score+'('+row+')',row.includes('v4')?'42501':'23514');
await run("reset role;insert into comments(name,content) values ('b','hide');update comments set status='rejected' where name='b'");
await migrate();await run(asAnon);await count(1);
await run("reset role;update comments set status='approved' where name='a';"+asAnon);await count(2);
await deny("insert into comments(name,content) select 'n',i::text from generate_series(1,11) i",'P0001')
await run('reset role');await file('02-verify');
await run("update comments set created_at=now()-interval '2 days'");
for(let i=0;i<10;i++)await run("insert into comments(name,content) select 'n','q"+i+"-'||i from generate_series(1,10) i;update comments set created_at=now()-interval '2 days'");
await run(asAnon);await deny(ins,'P0001');await run('reset role');await file('03-pause');await run(asAnon);await deny(ins,'42501');
console.log('PASS audit, migration twice, legacy, pending, rejected, approval, anonymous grants, length, links, duplicate, burst, queue, v3, verification, pause');await db.close()
})().catch(e=>{console.log(e.code,e.message.slice(0,180),e.position);process.exit(1)})

