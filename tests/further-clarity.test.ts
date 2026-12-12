import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { contentPackage, contentPackages, questionPackageVersion } from "../src/lib/content-package-content";
import { furtherClarityCounts } from "../src/lib/further-clarity";
import { studyLayout } from "../src/lib/authored-study";

const pure = contentPackages.filter(p => p.key.startsWith("9231-fp"));
const questions = pure.flatMap(p => p.questions);
const by = (suffix:string) => questions.find(q => q.id.endsWith(suffix))!;

test("all Pure questions keep identity, marks, expected answers and release lineage", () => {
  assert.equal(pure.length,13);
  assert.equal(new Set(questions.map(q=>q.id)).size,1668);
  for (const [key,count] of Object.entries(furtherClarityCounts)) {
    const previous = contentPackage(key,"1.2.0"), current = contentPackage(key);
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
