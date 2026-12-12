import assert from "node:assert/strict";
import test from "node:test";
import { contentPackages } from "../src/lib/content-package-content";
import { pureDecisions, pureEntrance } from "../src/lib/further-decisions";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";

test("both entrance sets and every chapter decision grade without exposing the keys",()=>{
  let count=0,total=0;
  for (const pack of contentPackages.filter(p=>p.key.startsWith("9231-fp"))) {
    const lesson=pack.lessons[0].id;
    const chapter=pureDecisions(lesson);
    const entry=pureEntrance(lesson);
    assert.equal(chapter.length,3,lesson);
    assert.equal(entry.length,["fp1_roots_coefficients","fp2_hyperbolic_exponential"].includes(lesson)?10:0,lesson);
    const checks=studyLayout(lesson,pack.version,false)!.study.extraPractice!;
    assert.equal(new Set(checks.map(q=>q.id)).size,checks.length);
    for(const q of [...chapter,...entry]) {
      const visible=checks.find(c=>c.id===q.id)!;
      assert(visible,lesson+" "+q.id);
      assert.doesNotMatch(JSON.stringify(visible),/"expected"|"solution":|katex-error/);
      assert("field" in q && typeof q.field.expected==="string");
      const expected=q.field.expected;
      assert.equal(gradeStudyCheck(lesson,q.id,expected,pack.version)?.status,"correct",lesson+"/"+q.id);
      const alternatives=q.field.options?Object.keys(q.field.options).filter(c=>c!==expected):["112"];
      for(const wrong of alternatives) assert.equal(gradeStudyCheck(lesson,q.id,wrong,pack.version)?.status,"retry",lesson+"/"+q.id);
      assert.equal(gradeStudyCheck(lesson,q.id,"",pack.version)?.status,"format");
      total++;
    }
    count++;
  }
  assert.deepEqual([count,total],[13,59]);
});
