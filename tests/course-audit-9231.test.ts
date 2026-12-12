import assert from "node:assert/strict";
import test from "node:test";
import {contentPackage, packageTopic} from "../src/lib/content-package-content";
import {pureDecisions} from "../src/lib/further-decisions";
import {furtherAssessments} from "../src/lib/further-staff-papers";
import {squarePublicQuestion} from "../src/lib/square-content";
import {statisticsCard} from "../src/lib/statistics-cards";

test("the sign in Vieta's rule does not assume three negative roots",()=>{
  const check=pureDecisions("fp1_roots_coefficients")[0];
  assert.match(check.solution,/\(-a\)\(-b\)\(-c\)=-abc=6/);
  assert.doesNotMatch(check.solution,/Multiplying three negative roots/);
});

test("the moving intersection changes vertical direction before approaching the pole",()=>{
  const q=furtherAssessments("9231-fp1-roots").flatMap(a=>a.questions).find(q=>q.question.includes("intersection moves"));
  assert.ok(q);
  const y=(c:number)=>4+c+2/(c+1);
  const turn=Math.SQRT2-1;
  assert.ok(y(0)>y(turn) && y(1)>y(turn));
  assert.ok(Math.abs(y(turn)-(3+2*Math.SQRT2))<1e-12);
  assert.match(q.solution,/3\+2\\sqrt2/);
});

test("density multiplier one reads as equality without altering the source",()=>{
  const p=contentPackage("9231-mechanics-equilibrium");
  const records=p.questions.filter(q=>/\b1 times\b/.test(q.prompt_html));
  assert.equal(records.length,10);
  for(const q of records){
    const topic=packageTopic(p.lessons.find(l=>l.key===q.lesson)!.id,p.version)!;
    const shown=squarePublicQuestion(topic,q.id)!;
    assert.match(shown.prompt,/the same (?:linear |volume )?(?:density|mass per unit area)/,q.id);
    assert.doesNotMatch(shown.prompt,/\b1 times\b/);
    assert.match(q.prompt_html,/\b1 times\b/);
  }
});

test("PGF coefficients use ticket frequencies and keep the answer private",()=>{
  const card=statisticsCard("stats_pgf_construct","1.2.0")!;
  const q=card.check;
  assert.match(q.prompt,/number of tickets/);
  assert.doesNotMatch(q.prompt,/3\/10/);
  assert.ok("field" in q);
  assert.equal(q.field.expected,"3/10");
});

test("both downward launches square the signed coefficient and use the future impact",()=>{
  const key="9231-mechanics-projectiles";
  const before=contentPackage(key,"1.1.0");
  const after=contentPackage(key,"1.1.1");
  assert.equal(before.questions.length,after.questions.length);
  for(const [index,q] of after.questions.entries()){
    const old=before.questions[index];
    assert.deepEqual({...q,solution_html:old.solution_html},old);
    if(!["prj9231-short-019","prj9231-written-010"].includes(q.id)){
      assert.equal(q.solution_html,old.solution_html);
      continue;
    }
    const [height,velocity]=q.id==="prj9231-short-019"?[21,-12]:[20,-9];
    const t=(velocity+Math.sqrt(velocity**2+20*height))/10;
    assert.ok(t>0 && Math.abs(height+velocity*t-5*t*t)<1e-12);
    assert.ok(q.solution_html.includes("\\sqrt{("+velocity+")^2+20("+height+")}"));
    assert.ok(q.solution_html.includes("\\approx "+t.toPrecision(3)));
    assert.match(old.solution_html,/sqrt\{-\d+\^2/);
    const id=after.lessons.find(l=>l.key===q.lesson)!.id;
    assert.deepEqual(packageTopic(id,after.version)?.revisedQuestions,packageTopic(id,before.version)?.revisedQuestions);
  }
});
