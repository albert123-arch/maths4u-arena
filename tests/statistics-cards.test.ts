import { bankRevision } from "../src/lib/content-package-content";
import test from "node:test";
import assert from "node:assert/strict";
import labs from "../content/original/9231-labs/study.json";
import {gradeStudyCheck, studyLayout, studyCheckSolution} from "../src/lib/authored-study";
import {statisticsCard} from "../src/lib/statistics-cards";

function verify(id:string,version:string){
  const card=statisticsCard(id,version);
  assert(card,id);
  assert.equal(statisticsCard(id,"1.0.0"),undefined);
  const {check}=card;
  assert("field" in check);
  const layout=studyLayout(id,version,false)!;
  const section=layout.study.sections.find(s=>s.id==="statistics-transfer")!;
  const example=section.blocks[0];
  assert(example.kind==="example");
  const prompt=layout.examples[example.index].question;
  assert.match(prompt,/<table>/);
  if(card.example.question.includes("<img")){
    assert.match(prompt,/<img /);
    assert.match(JSON.stringify(section),/<img /);
  }
  assert(!("steps" in layout.examples[example.index]));
  assert.match(JSON.stringify(section),/<table>/);
  assert.doesNotMatch(JSON.stringify(section),/"expected":|"solution":|katex-error/);
  const solution=studyCheckSolution(id,check.id,version);
  assert(solution && !solution.includes("katex-error"));
  const key=String(check.field.expected);
  assert.equal(gradeStudyCheck(id,check.id,key,version)?.status,"correct",id+" "+key);
  assert.notEqual(gradeStudyCheck(id,check.id,"9999",version)?.status,"correct");
  assert.equal(gradeStudyCheck(id,check.id,"",version)?.status,"format");
}
for(const [chapter,lab] of Object.entries(labs)) if(chapter.includes("stats-")){
  test(chapter+" · worked data, transfer, grading and retained lab routes",()=>{
    for(const id of lab.lessonIds)verify(id,lab.version);
  });
}
for(const chapter of ["normal","counting","binomial-geometric","representation","central-tendency","variation","probability","distributions"]) {
  test(chapter+" · S1 worked data and independent transfer",()=>{
    const revision=bankRevision("9709-s1-"+chapter,"1.1.0")!;
    assert.equal(revision.current.lessons.length,5);
    for(const lesson of revision.current.lessons) verify(lesson.id,"1.1.0");
  });
}
