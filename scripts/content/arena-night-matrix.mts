import {createHash} from "node:crypto";
import {mkdirSync,writeFileSync} from "node:fs";
import assert from "node:assert/strict";
import {contentPackages,contentPackage,packageTopic} from "../../src/lib/content-package-content";
import {studyLayout} from "../../src/lib/authored-study";
import {purePractice} from "../../src/lib/further-practice";
import {furtherWrittenLinks} from "../../src/lib/further-written-links";
import {isExplorerBlock} from "../../src/lib/classroom-presentation-model";

const out=".local/arena-night";
mkdirSync(out,{recursive:true});
const shape=(s:string)=>s.replace(/<\/?(?:p|br|em|strong|div|ul|ol|li|table|tr|td|span|img|sup|sub|b|i|th|thead|tbody)\b[^>]*>/gi," ").replace(/\s+/g," ").trim().replace(/\d+(?:\.\d+)?/g,"#");
const hash=(s:string)=>createHash("sha256").update(s).digest("hex").slice(0,16);
const visual=(s:string)=>/<(svg|img|table)\b/i.test(s);
const revisions=[],lessons=[],models=[],pairs=[];
for(const p of contentPackages.filter(p=>/^(0862-|0606-|9231-(fp[12]|stats)-|9709-s1-)/.test(p.key))){
 const pure=p.key.startsWith("9231-fp");
 if(pure){
   const original=contentPackage(p.key,"1.2.0");
   const variants=new Map(original.questions.filter(q=>q.collection==="variant").map(q=>[q.family_uid,q]));
   for(const q of original.questions.filter(q=>q.collection==="short")){
     const v=variants.get(q.family_uid);
     assert(v,q.id);
     const masked=shape(v.prompt_html)===shape(q.prompt_html);
     pairs.push({chapter:p.key,lesson:q.lesson,uid:q.id,variant:v.id,masked,role:"same-family retry"});
   }
 }
 let mc=0,short=0,written=0;
 for(const l of p.lessons){
   const qs=p.questions.filter(q=>q.lesson===l.key);
   const layout=studyLayout(l.id,p.version,false);
   const plan=purePractice(l.id,p.version);
   const labs=layout?.study.sections.flatMap(s=>s.blocks.filter(isExplorerBlock).map(b=>b.kind))??[];
   const examples=layout?.examples??[];
   const writtenLinks=furtherWrittenLinks.get(l.id)??[];
   const exam=qs.filter(q=>q.collection==="exam").map(q=>q.id);
   if(pure)assert(exam.length || writtenLinks.length,l.id);
   lessons.push({package:p.key,version:p.version,id:l.id,route:packageTopic(l.id,p.version)?.path,questions:qs.length,visual:qs.filter(q=>visual(q.prompt_html)).length,
     examples:examples.length,workedVisual:examples.filter(ex=>visual(ex.question)).length,labs,core:plan?.core,exam,writtenLinks});
   for(const q of qs){
     const role=!q.fields.length?"written":q.fields.length===1&&q.fields[0].type==="choice"?"mc":"short";
     if(role==="mc")mc++;else if(role==="short")short++;else written++;
     if(pure)models.push({uid:q.id,version:p.version,lesson:l.id,skill:l.title,family:q.family_uid,form:hash(shape(q.prompt_html)),mode:q.collection,visual:visual(q.prompt_html),
       role:plan?.core.includes(q.id)?"core":q.collection==="variant"?"retry":q.collection==="exam"?"written":plan?"extra":"practice",
       fields:q.fields.map(f=>f.type),firstInstruction:shape(q.prompt_html).split(/\s+/).slice(0,2).join(" ")});
   }
 }
 assert.equal(mc+short+written,p.questions.length,p.key);
 revisions.push({key:p.key,version:p.version,count:p.lessons.length,mc,short,written});
}
const summary={revisions,lessons,models,pairs};
writeFileSync(out+"/matrix.json",JSON.stringify(summary));
console.log("chapters, lessons, Pure items, pairs, masked",revisions.length,lessons.length,models.length,pairs.length,pairs.filter(p=>p.masked).length);
for(const chapter of new Set(pairs.map(p=>p.chapter))){
 const rows=pairs.filter(p=>p.chapter===chapter);
 console.log(chapter,rows.length,rows.filter(p=>p.masked).length);
}
