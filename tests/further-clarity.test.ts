import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { contentPackage, contentPackages, questionPackageVersion } from "../src/lib/content-package-content";
import { furtherClarityCounts } from "../src/lib/further-clarity";
import { gradeSquare, squareQuestion } from "../src/lib/square-content";
import { furtherWrittenLinks } from "../src/lib/further-written-links";
import { furtherPractice,purePractice } from "../src/lib/further-practice";
import { studyLayout } from "../src/lib/authored-study";

const pure = contentPackages.filter(p => p.key.startsWith("9231-fp"));
const questions = pure.flatMap(p => p.questions);
const by = (suffix:string) => questions.find(q => q.id.endsWith(suffix))!;

test("all Pure questions keep identity, marks, expected answers and release lineage", () => {
  assert.equal(pure.length,13);
  assert.equal(new Set(questions.map(q=>q.id)).size,1696);
  for (const [key,count] of Object.entries(furtherClarityCounts)) {
    const previous = contentPackage(key,"1.2.0"), current = contentPackage(key,"1.2.1");
    assert.equal(current.version,"1.2.1");
    assert.equal(current.questions.length,previous.questions.length);
    assert.deepEqual(current.lessons,previous.lessons);
    let replaced=0;
    current.questions.forEach((q,i)=>{
      const before=previous.questions[i];
      assert.equal(q.id,before.id);
      assert.equal(q.marks,before.marks);
      assert.deepEqual(q.fields,before.fields);
      if (questionPackageVersion(current,q.id)!==current.version) {
        assert.deepEqual(q,before);
        return;
      }
      replaced++;
      for(const match of q.prompt_html.matchAll(/\\\((.*?)\\\)/g)) katex.renderToString(match[1],{throwOnError:true});
    });
    assert.equal(replaced,count);
    for (const lesson of current.lessons) assert(studyLayout(lesson.id,current.version,false)?.study.sections.length);
  }
});

test("reciprocal, recurrence, matrix and differential equation corrections",()=>{
  for(const variant of ["P","V"]){
    assert(by("RPE-V3-L08-"+variant+"02").prompt_html.includes("\\frac{1}{r+1}"));
    assert(by("CPX-V2-L04-"+variant+"03").prompt_html.includes("three values of \\(x\\)"));
    const ode=by("ODE-V2-L01-"+variant+"02");
    assert(ode.prompt_html.includes("\\frac{C}{x^k}"));
    const [k,p,c,initial,rhs]=variant==="P"?[3,2,1,3,10]:[2,3,-2,1,12];
    assert.equal(p+c,initial);
    for(const x of [0.5,1,2]){
      const y=p*x*x+c*x**(-k), dy=2*p*x-k*c*x**(-k-1);
      assert.equal(x*dy+k*y,rhs*x*x);
    }
    for (const n of ["01","02","03"]) {
      const rhs=by("IND-V2-L04-"+variant+n).prompt_html.split("u_{n+1}=")[1].split("\\)")[0];
      assert(rhs.includes("u_n"));
      assert.doesNotMatch(rhs,/\bu\b/);
    }
    for (const n of ["01","03"]) assert.doesNotMatch(by("MAT-V1-L03-"+variant+n).prompt_html,/order 3/);
    assert(by("POL-V1-L02-"+variant+"03").prompt_html.includes("-\\pi\\le\\theta\\le\\pi"));
    assert.match(by("CPX-V2-L04-"+variant+"01").parts[0].marking_criteria[0].guidance_html!,/distinct/);
  }
  assert(by("CPX-V2-L02-P02").prompt_html.includes("\\le a<"));
  for (let i=0;i<4;i++){
    assert.doesNotMatch(by("further-ode-transfer-"+i).title,/resonance/i);
    assert.match(by("further-maclaurin-transfer-"+i).prompt_html,/e\^\{[2]?x\}/);
  }
});

test("three different first decisions and one written task belong to each pilot lesson",()=>{
  for (const [id,plan] of furtherPractice) {
    const p=pure.find(pack=>pack.lessons.some(l=>l.id===id))!;
    assert.equal(p.version,plan.version);
    const lesson=p.lessons.find(l=>l.id===id)!;
    const set=[...plan.core,plan.written].map(uid=>p.questions.find(q=>q.lesson===lesson.key && q.id===uid)!);
    assert.equal(new Set(set.map(q=>q.family_uid)).size,4);
    assert.deepEqual(set.map(q=>q.collection),["short","short","short","exam"]);
    assert(studyLayout(id,plan.version,false)?.study.sections.length);
  }
  assert(Math.abs(Array.from({length:6},(_,i)=>56/(i+1)-56/(i+3)).reduce((a,b)=>a+b,0)-69)<1e-10);
  assert(1/39+1/40>1/20 && 1/40+1/41<1/20);
});

test("each lesson has written practice and every secondary link resolves to the original UID",()=>{
  const lessons = pure.flatMap(p=>p.lessons.map(l=>({id:l.id,qs:p.questions.filter(q=>q.lesson===l.key)})));
  assert.equal(lessons.length,124);
  for (const source of lessons) {
    const links = furtherWrittenLinks.get(source.id) ?? [];
    assert(source.qs.some(q=>q.collection==="exam") || links.length,source.id);
    for(const [target,uid] of links) {
      const q = lessons.find(l=>l.id===target)?.qs.find(q=>q.id===uid);
      assert(q && q.collection==="exam",uid);
      assert.equal(source.id.slice(0,3),target.slice(0,3));
    }
  }
});

test("pilot fields accept independent values and reject common errors",()=>{
  for(const [uid,right,wrong] of [
    ["arena-series-endpoint",{limit:"11"},{limit:"12"}],
    ["arena-series-cancellation",{sum:"138/112",terms:"4"},{sum:"7/8",terms:"2"}],
    ["arena-map-reflection",{gradient:"-1",image:"(5,-2)"},{gradient:"1",image:"(-5,2)"}],
    ["arena-map-order",{first:"(7,-3)",second:"(-5,-3)"},{first:"(-5,-3)",second:"(7,-3)"}],
    ["arena-map-preimage",{point:"(2,3)",count:"1"},{point:"(7,11)",count:"2"}],
  ] as const) {
    const q = squareQuestion(uid,uid.includes("series")?"fp1_series_mixed":"fp1_matrices_plane_maps");
    assert.equal(gradeSquare(q,right).correct,true,uid);
    assert.equal(gradeSquare(q,wrong).correct,false,uid);
  }
});

test("all fifteen flagged lessons separate different reasoning from extra repetitions",()=>{
  let lessons=0,added=0;
  for(const p of pure.filter(p=>p.version==="1.2.3")){
    const earlier=contentPackage(p.key,"1.2.2");
    assert.deepEqual(p.questions.slice(0,earlier.questions.length),earlier.questions);
    for(const l of p.lessons){
      const plan=purePractice(l.id,p.version);
      if(!plan)continue;
      lessons++;
      const core=plan.core.map(uid=>p.questions.find(q=>q.lesson===l.key && q.id===uid)!);
      assert.equal(new Set(core.map(q=>q.family_uid)).size,3);
      for(const q of core.filter(q=>q.id.startsWith("arena-fp1-"))){
        const model=squareQuestion(q.id,l.id);
        const right=Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)]));
        assert(gradeSquare(model,right).correct,q.id);
        assert(!gradeSquare(model,{...right,value1:"-111"}).correct,q.id);
        added++;
      }
    }
  }
  assert.deepEqual([lessons,added],[15,22]);
});
