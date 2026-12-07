// Local acceptance harness. Run from the Arena root against an isolated test database only.
import type {ExactField} from '../../src/lib/exact-answer';
import assert from'node:assert/strict';import{writeFileSync,readFileSync,mkdirSync} from 'node:fs';import{randomUUID}from'node:crypto';import{contentPackage}from'../../src/lib/content-package-content';
const chapter=process.argv[2]??'projectiles';assert(['projectiles','equilibrium','circular'].includes(chapter));const p=contentPackage('9231-mechanics-'+chapter),base='http://127.0.0.1:3160',out=(process.env.MECHANICS_QA_OUT??'.local/mechanics-owner-qa')+'/';
mkdirSync(out+'/screens',{recursive:true});
type Check={kind:string;id:string;fields:ExactField[]};
const raw=JSON.parse(readFileSync(`content/original/9231-mechanics/${chapter}-study-v1.json`,'utf8')) as Record<string,{sections:{blocks:Check[]}[];extraPractice?:Check[]}>;let study=0,automatic=0,written=0,help=0;
async function post(path:string,data:unknown){const r=await fetch(base+path,{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(120000)});assert.equal(r.status,200,path+' '+await r.clone().text());const j=await r.json();return j.data??j;}
const a=(fs:{key:string;expected:string|string[]}[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(';'):f.expected]));
for(const l of p.lessons){
 for(const c of [...raw[l.id].sections.flatMap(s=>s.blocks),...raw[l.id].extraPractice??[]].filter(b=>b.kind==='check'&&b.id.startsWith('fm-'+chapter+'-v1-'))){const value=await post('/api/learning/study-check',{lessonId:l.id,id:c.id,...(c.fields.length===1?{answer:a(c.fields)[c.fields[0].key]}:{answers:a(c.fields)})});assert.equal(value.status,'correct',c.id);const s=await post('/api/learning/study-solution',{lessonId:l.id,id:c.id});assert(s.html&&!s.html.includes('katex-error'),c.id);study++;}
 for(const q of p.questions.filter(q=>q.lesson===l.key)){
  const path='/api/learning/packages/'+l.id,answers=a(q.fields),data={uid:q.id,version:p.version,eventKey:randomUUID(),at:Date.now(),helpUsed:false,answers};
  if(q.fields.length){assert((await post(path+'/check',data)).correct,q.id);const f=q.fields[0],missing={...answers};delete missing[f.key];assert(!(await post(path+'/check',{...data,eventKey:randomUUID(),answers:missing})).correct,q.id);assert(!(await post(path+'/check',{...data,eventKey:randomUUID(),answers:{...answers,[f.key]:f.type==='choice'?Object.keys(f.options!).find(k=>k!==f.expected):'999'}})).correct,q.id);automatic++;}else written++;
  for(const kind of['hint','solution','guidance']){const h=await post(path+'/help',{uid:q.id,version:p.version,kind,...(kind==='hint'?{}:q.fields.length?{access:'attempt',answers}:{access:'paper'})});assert(!JSON.stringify(h).includes('katex-error'),q.id);if(kind==='guidance'){assert.equal(h.total,q.marks);assert.equal(h.rows.reduce((n:number,r:{marks:number})=>n+r.marks,0),q.marks);}help++;}
 }
 console.log(JSON.stringify({lesson:l.id,study,automatic,written,help}));
}
writeFileSync(out+chapter+'-native-http.json',JSON.stringify({study,automatic,written,help,errors:0},null,2));
