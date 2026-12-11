import assert from "node:assert/strict";
import { test } from "node:test";
import { DomUtils, parseDocument } from "htmlparser2";
import katex from "katex";
import papers from "../content/original/0580/trigonometry-stage12g-assessments.json";
import study from "../content/original/0580/trigonometry-stage12g-study.json";
import { studyCheckSolution, studyLayout, studyPaperSolutions, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageQuestions, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { sineRuleIntersections, trigPlotBranches, trigRoots } from "../src/lib/igcse-trigonometry-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous = contentPackage("0580-trigonometry","1.0.1"), current = contentPackage(previous.key,"1.1.0");
const prefix = "M4U-0580-PKG35-", lessonPrefix = "igcse-0580-trigonometry-";
const topic = (key:string)=>packageTopic(lessonPrefix+key,current.version)!;
const item = (key:string,suffix:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===prefix+suffix)!;

test("Trigonometry adds 249 distinct items and retains the 300 legacy questions with their versions",async()=>{
  assert.deepEqual(contentPackageVersions(current.key).map(p=>p.version),["1.1.0","1.0.1","1.0.0"]);
  assert.deepEqual(current.lessons.map(l=>l.id),previous.lessons.map(l=>l.id));
  assert.deepEqual(current.questions.slice(0,300),previous.questions);
  assert.equal(questionPackageVersion(current,previous.questions[0].id),"1.0.0");
  const added=current.questions.slice(300);
  assert.equal(added.length,249);
  assert.equal(added.filter(q=>q.collection==="short").length,210);
  assert.equal(added.some(q=>q.id===prefix+"01-Q003"),false);
  assert.equal((await readPackageAssets(current)).length,201);
  for(const row of added) {
    const t=topic(row.lesson), q=packageQuestions(t.key,current.version)!.find(item=>item.id===row.id)!;
    const task=packageTask(current,row);
    assert.equal(task.parts.reduce((n,p)=>n+p.maxPoints,0),row.marks);
    assert.doesNotMatch(JSON.stringify([squarePublicQuestion(t,q.id),squareHelp(q,"solution")]),/katex-error/);
    if (row.collection==="exam") {
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(q,{}).correct,false);
    } else {
      const answers=Object.fromEntries(row.fields.map(f=>[f.key,f.igcse_format?.kind==="trig-angles"
        ? (JSON.parse(String(f.expected)) as string[]).join(", ") || "none"
        : String(f.expected)]));
      assert.ok(gradeSquare(q,answers).correct,q.id+" "+JSON.stringify(answers));
      assert.match(row.solution_html,/Suggested marks for written working/);
    }
  }
});

test("exact-value equivalence, angles, bearings and source precision use production checks",()=>{
  function verify(key:string,suffix:string,answers:Record<string,string>,good:string[],bad:string[],field="answer1") {
    const q=item(key,suffix);
    for(const answer of good) assert.ok(gradeSquare(q,{...answers,[field]:answer}).correct,q.id+" "+answer);
    for(const answer of bad) assert.equal(gradeSquare(q,{...answers,[field]:answer}).correct,false,q.id+" "+answer);
  }
  verify("exact-values","05-Q003",{},["1/sqrt(2)","sqrt(2)/2","√8/4"],["0.7071","1/2","50%","sqrt(2)/0"]);
  verify("trig-equations","07-Q001",{},["162.5°, 17.5°","{x=17.5 or x=162.5}"],["17.5","17.5, 17.5","17.5, 162.5, 0","17.46, 162.54"]);
  verify("trig-graphs","06-Q014",{},["360°, 0°, 180°"],["0,180","0,180,180","0,180,360,360"]);
  verify("trig-equations","07-Q008",{},["no solutions","∅","{}"],["0","0°","90°"]);
  verify("sine-rule","08-Q013",{},["No triangle exists","none"],["90°","0°"]);
  const bearings=item("bearings-and-two-dimensions","03-Q001");
  const distance=String(bearings.fields[0].expected), expected=String(bearings.fields[1].expected);
  verify("bearings-and-two-dimensions","03-Q001",{answer1:distance},[expected,expected+"°"],[String(Number(expected)),expected+"0"],"answer2");
  const sine=current.lessons.find(l=>l.key==="sine-rule")!;
  assert.match(sine.examples[0].solution,/20\.0\\,\\mathrm\{cm\}/);
  assert.match(previous.lessons.find(l=>l.key==="sine-rule")!.examples[0].solution,/20\\,\\mathrm\{cm\}/);
  const cosine=studyLayout(lessonPrefix+"cosine-rule-and-area",current.version)!;
  assert.doesNotMatch(JSON.stringify(cosine),/[ÃÂâ�]/);
  assert.ok(studyRevision(sine.id,current.version));
});

test("Core redirects seven Extended topics while classroom and protected guided steps use the same edition",()=>{
  const bank = new Map(current.questions.map(q=>[q.id,q.id]));
  let modelCount=0,guidedCount=0;
  for(const lesson of current.lessons) {
    const t=topic(lesson.key), previousLayout=studyLayout(lesson.id,previous.version)!, latest=studyLayout(lesson.id,current.version)!;
    const shared=/-(?:pythagoras|right-triangle-ratios|bearings-and-two-dimensions)$/.test(lesson.id);
    assert.equal(paperPracticePath(t,1)===t.path,shared);
    assert.equal(latest.examples.length,previousLayout.examples.length+2);
    for(const slide of classroomLessonSlides(t.summary,latest,undefined,t.path))
      if(slide.kind==="explorer" && slide.block.kind==="igcseTrigonometryLab") modelCount++;
    for(const block of latest.study.sections.flatMap(section=>section.blocks)) {
      if (block.kind==="igcseGeometryLab") for(const state of block.variants) {
        assert.ok(!("solution" in state));
        assert.ok(studyCheckSolution(lesson.id,state.id,current.version));
        assert.equal(studyCheckSolution(lesson.id,state.id,previous.version),undefined);
        guidedCount++;
      }
    }
    for(const paper of [1,2,3,4]) {
      const view=squarePublicLesson(t,bank,{paper});
      assert.equal(view.questions.filter(q=>q.uid.startsWith(prefix)).length,current.questions.filter(q=>
        q.id.startsWith(prefix)&&q.lesson===lesson.key&&q.paper_numbers?.includes(paper)).length);
      assert.doesNotMatch(JSON.stringify(view),/M4U-0580-PKG35-\d{2}-[AB]\d{3}/);
    }
    assert.ok(papers.every(p=>studyPaperSolutions(lesson.id,p.id,current.version)===undefined));
  }
  assert.equal(modelCount,10);
  assert.equal(guidedCount,67);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[13,33,12],[13,33,12]]);
});

test("graph branches never cross asymptotes and SSA checks all feasible non-degenerate triangles",()=>{
  assert.deepEqual(trigRoots("sin",0),[0,180,360]);
  assert.deepEqual(trigRoots("cos",1),[0,360]);
  assert.deepEqual(trigRoots("sin",1),[90]);
  assert.deepEqual(trigRoots("sin",1.1),[]);
  assert.deepEqual(trigRoots("tan",0),[0,180,360]);
  assert.deepEqual(trigRoots("cos",0,90,270),[90,270]);
  const branches=trigPlotBranches("tan");
  assert.equal(branches.length,3);
  for(const branch of branches) assert.ok([90,270].every(x=>branch.every(p=>p[0]<x)||branch.every(p=>p[0]>x)));
  assert.equal(sineRuleIntersections(30,7,12).angles.length,2);
  assert.equal(sineRuleIntersections(30,6,12).angles.length,1);
  assert.equal(sineRuleIntersections(30,5,12).angles.length,0);
  assert.equal(sineRuleIntersections(110,7,6).angles.length,1);
  assert.equal(sineRuleIntersections(110,6,6).angles.length,0);
  for(const A of [20,30,90,120]) for(const a of [2,6,18]) for(const b of [4,12,18]) {
    const {hits,angles}=sineRuleIntersections(A,a,b);
    assert.ok(hits.every(n=>n>0));
    assert.ok(angles.every(B=>B>0&&A+B<180));
  }
});

test("the additive teaching, practice and assessment maths render with strict KaTeX",()=>{
  let count=0;
  function check(value:unknown) {
    if(typeof value==="string") {
      const content=DomUtils.textContent(parseDocument(value));
      for(const math of content.matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)) {
        assert.doesNotThrow(()=>katex.renderToString(math[1]??math[2],{throwOnError:true,strict:"error"}),math[0]);
        count++;
      }
    } else if(value&&typeof value==="object") {
      for(const field of Object.values(value)) check(field);
    }
  }
  check([study,papers,current.questions.slice(300)]);
  assert.ok(count>900);
});
