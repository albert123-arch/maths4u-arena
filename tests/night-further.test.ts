import assert from "node:assert/strict";
import test from "node:test";
import { packageTopic } from "../src/lib/content-package-content";
import { studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { addmathsStaffAssessments } from "../src/lib/addmaths-staff-assessments";
import { assessmentChapters } from "../src/lib/night-assessment-index";
import { questionsForTopic } from "../src/lib/square-content";

test("FP1 and FP2 staff paper structure, routes, rendering, distinct items and public boundaries",async()=>{
  let chapters=0,mocks=0,transfer=0;
  const stems=new Set<string>();
  for(const chapter of assessmentChapters.filter(c=>c.packageKey.startsWith("9231-"))){
    const route=addmathsStaffAssessments.get("learning/"+chapter.packageKey+"-assessments")!;
    assert(route.protectedForm);
    const {anchor,version}=chapter;
    assert.equal(packageTopic(anchor,version)?.packageKey,chapter.packageKey);
    const shared=JSON.stringify([studyLayout(anchor,version,false),questionsForTopic(anchor,version)]);
    const forms=(await route.load()).default;
    const families=new Set<string>();
    for(const f of forms){
      const mock=f.id.startsWith("Mock");
      const delayed=f.id==="Transfer";
      if(mock)mocks++;else if(delayed)transfer++;else chapters++;
      assert.equal(f.questions.length,mock?10:delayed?1:3);
      assert.equal(f.questions.reduce((s,q)=>s+q.marks,0),f.marks);
      assert.equal(f.marks,mock?75:delayed?7:21);
      for(const q of f.questions){
        const content=renderContent(q.question+q.solution+q.marking);
        assert(!/katex-error|\$/.test(content),q.id);
        assert(content.includes("katex"),q.id);
        assert(!stems.has(q.question));
        stems.add(q.question);
        if(!mock){
          const family=q.marking!.split(" · ")[1].split(".")[0];
          assert(!families.has(family));
          families.add(family);
        }
        assert(!shared.includes(q.id)&&!shared.includes(q.question));
      }
    }
  }
  assert.deepEqual([chapters,mocks,transfer,stems.size],[26,4,13,131]);
});
