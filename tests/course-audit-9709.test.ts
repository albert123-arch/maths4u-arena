import assert from "node:assert/strict";
import test from "node:test";
import {contentPackage,packageTopic} from "../src/lib/content-package-content";
import {questionsForTopic,squarePublicQuestion,squareHelp,gradeSquare} from "../src/lib/square-content";

function example(lessonId: string, uid: string) {
  const topic=packageTopic(lessonId)!;
  const q=questionsForTopic(lessonId,topic.version).find(q=>q.id===uid)!;
  const view=squarePublicQuestion(topic,uid)!;
  return {q,view};
}

test("P1 recurrence variants ask different questions and retain the exact common ratio",()=>{
  const id="orig_series_trig_geometric";
  const prefix="M4U-9709-P1-SR-CHECK-GP_CONDITIONS-4-";
  const first=example(id,prefix+"0"),second=example(id,prefix+"1");
  assert.notEqual(first.view.prompt,second.view.prompt);
  assert.ok(gradeSquare(second.q,{triple:"A",ratio:"1/3"}).correct);
  assert.ok(!gradeSquare(second.q,{triple:"A",ratio:"3"}).correct);
});

test("P3 explicitly discards impossible branches of a modulus equation",()=>{
  for(const suffix of ["056","105"]){
    const lesson=suffix==="056"?"modulus_equations":"modulus_inequalities";
    const {q}=example("orig_9709_p3_alg_"+lesson,"m4u_p3_alg_v1_"+suffix);
    assert.match(squareHelp(q,"solution"),/no solution in this interval/);
  }
});

test("S1 explains units consistently and keeps the quartile and precision rules",()=>{
  const a=example("orig_9709_s1_rep_histograms","M4U-9709-S1-01-F027-M");
  assert.match(a.view.prompt,/at least 1 item\./);
  assert.match(a.view.prompt,/3 significant figures/);
  assert.match(a.view.prompt,/middle value/);
  const b=example("orig_9709_s1_rep_boxplots","M4U-9709-S1-01-F041-M");
  assert.match(squareHelp(b.q,"solution"),/1 hour 1 minute\b/);
  const c=example("orig_9709_s1_rep_boxplots","M4U-9709-S1-01-F041-V1");
  assert.match(c.view.prompt,/2 hours 1 minute\b/);
});

test("normal probabilities are accepted at the specified precision including a tiny positive tail",()=>{
  const p=contentPackage("9709-s1-normal");
  for(const [suffix,field,answer] of [
    ["INVERSE_NORMAL-4-1","probability","0.7000"],
    ["NORMAL_MODELS-1-0","condition","0.5000"],
    ["MIXED_INVERSE-4-1","negative","0.0000"],
  ] as const){
    const uid="M4U-9709-S1-NORM-CHECK-"+suffix;
    const item=p.questions.find(q=>q.id===uid)!;
    const {q}=example(p.lessons.find(l=>l.key===item.lesson)!.id,uid);
    const values=Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)]));
    assert.equal(Number(values[field]).toFixed(4),answer);
    assert.equal(gradeSquare(q,{...values,[field]:answer}).correct,true);
    assert.equal(gradeSquare(q,{...values,[field]:"0.9000"}).correct,false);
  }
});
