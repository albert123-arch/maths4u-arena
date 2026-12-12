import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0606/night-editions.json";
import study from "../content/original/0606/night-study.json";
import { bankRevision, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { gradeSquare,questionsForTopic,squarePublicLesson } from "../src/lib/square-content";
import { studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { addmathsStaffAssessments } from "../src/lib/addmaths-staff-assessments";
import { validatePackageSvg } from "../src/lib/content-package-svg";

for(const [key,edition] of Object.entries(editions)){
  test(key+" · additive bank, identity, rendered solutions, answer checking and staff boundary",async()=>{
    const revision=bankRevision(key,edition.version)!;
    const pack=revision.current;
    assert.equal(revision.previous.version,edition.previous);
    assert.deepEqual(pack.questions.slice(0,revision.previous.questions.length),revision.previous.questions);
    assert.deepEqual(pack.lessons,revision.previous.lessons);
    assert.equal(revision.retired?.size,0);
    assert.equal(revision.changed.size,edition.questions.length);
    for(const q of revision.previous.questions){
      assert.equal(questionPackageVersion(pack,q.id),questionPackageVersion(revision.previous,q.id));
    }
    await readPackageAssets(pack);
    const staff=addmathsStaffAssessments.get("learning/"+key+"-assessments")!;
    assert(staff.protectedForm);
    const forms=(await staff.load()).default;
    const held=new Set<string>();
    assert.deepEqual(forms.map(f=>f.id),["A","B"]);
    for(const form of forms){
      assert.equal(form.questions.reduce((s,q)=>s+q.marks,0),form.marks);
      for(const q of form.questions){
        assert(!held.has(q.id));
        held.add(q.id);
        for(const field of [q.question,q.solution,q.marking]){
          assert(field);
          assert(!renderContent(field).includes("katex-error"),q.id);
        }
        for(const image of [q.statementGraphic,q.solutionGraphic])if(image)
          validatePackageSvg(Buffer.from(image.svgBase64,"base64"),image.width,image.height);
      }
    }
    for(const lesson of pack.lessons){
      const id=lesson.id;
      const topic=packageTopic(id,pack.version)!;
      assert.equal(topic.path,packageTopic(id,edition.previous)!.path);
      const all=questionsForTopic(id,pack.version);
      const original=studyLayout(id,edition.previous)!;
      const current=studyLayout(id,pack.version)!;
      const section=current.study.sections.at(-1)!;
      assert.equal(section.id,"additional-workshop");
      assert.deepEqual(current.examples.slice(0,original.examples.length),original.examples);
      assert.deepEqual(current.study.sections.slice(0,-1),original.study.sections);
      for(const ex of current.examples.slice(original.examples.length)){
        assert(![ex.question,...ex.steps].join("").includes("katex-error"));
      }
      const records=study[id as keyof typeof study];
      const added=all.filter(q=>revision.changed.has(q.id));
      assert.deepEqual(added.map(q=>q.id),records.practice.map(q=>q.uid));
      const publicCopy=JSON.stringify(studyLayout(id,pack.version,false));
      for (const uid of held)assert(!publicCopy.includes(uid));
      const visible=new Map(all.map(q=>[q.id,q.id]));
      for(const link of section.practiceLinks!){
        const item=new URL(link.href,"http://localhost").searchParams.get("item")!;
        assert.equal(squarePublicLesson(topic,visible,{item}).initialUid,item);
      }
      for(const q of added){
        assert(!held.has(q.id));
        const task=packageTask(pack,pack.questions.find(row=>row.id===q.id)!);
        assert.equal(task.parts.reduce((s,p)=>s+p.maxPoints,0),q.marks);
        for(const html of [q.prompt_html,q.hint_html,q.solution_html,q.answer_html,...q.fields.flatMap(f=>Object.values(f.options??{}))])
          assert(!renderContent(html).includes("katex-error"),q.id);
        if(q.fields.length){
          const answers=Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)]));
          assert(gradeSquare(q,answers).correct,q.id);
          const field=q.fields[0];
          answers[field.key]=field.options?Object.keys(field.options).find(k=>k!==field.expected)!:"-999971";
          assert(!gradeSquare(q,answers).correct,q.id);
        }else assert.equal(task.parts[0].kind,"MANUAL");
      }
    }
  });
}
test("mixed practice reuses the source tasks",()=>{
  const mixed=Object.values(study).flatMap(l=>l.practice.filter(q=>q.group==="mixed").map(q=>q.uid));
  assert.equal(new Set(mixed).size,350);
});

import {progression, displacement, velocity, acceleration, travel, peak, output} from "../src/lib/additional-workshop";

test("distance counts both reversals and grows even on the return leg",()=>{
  assert.deepEqual([0,1,2,3,4].map(travel),[0,4,6,8,12]);
  for(let i=1;i<=80;i++){
    const t=i/20, h=1e-5;
    assert(travel(t)>=travel(t-.05));
    assert(Math.abs((displacement(t+h)-displacement(t-h))/(2*h)-velocity(t))<1e-6);
    assert(Math.abs((velocity(t+h)-velocity(t-h))/(2*h)-acceleration(t))<1e-6);
    assert(output(peak(t))>=output(t));
  }
  assert.deepEqual(progression(3),{arithmetic:16,geometric:18});
});
