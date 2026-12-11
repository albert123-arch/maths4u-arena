import assert from "node:assert/strict";
import { test } from "node:test";
import assessments from "../content/original/0580/functions-stage12g-assessments.json";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact, type ExactField } from "../src/lib/exact-answer";
import { functionsControls, functionsModel, type FunctionsLab } from "../src/lib/igcse-functions-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const before = contentPackage("0580-functions", "1.0.0");
const current = contentPackage(before.key, "1.1.0");
const topic = (key: string) => packageTopic("igcse-0580-functions-" + key,current.version)!;
const item = (key: string, suffix: string) => packageQuestions(topic(key).key,current.version)!
  .find(q=>q.id==="M4U-0580-PKG31-"+suffix)!;

function answer(field: ExactField) {
  const exact = String(field.expected);
  if (field.igcse_format?.kind === "exact-coordinate-pair") return "(" + JSON.parse(exact).join(", ") + ")";
  if (field.igcse_format?.kind === "ordered-values") return JSON.parse(exact).join(", ");
  return exact;
}

test("Functions retains 180 task records and imports 120 questions with safe diagrams and the intended grading", async () => {
  assert.deepEqual(current.lessons,before.lessons);
  assert.deepEqual(current.questions.slice(0,180),before.questions);
  const diagrams = await readPackageAssets(current);
  assert.equal(diagrams.length,4);
  assert.ok(diagrams.every(({asset})=>asset.role==="STATEMENT"&&asset.caption.includes(" maps to ")));
  const added = current.questions.slice(180);
  assert.equal(added.length,120);
  assert.equal(added.filter(q=>q.collection==="short").length,100);
  for (const q of added) {
    const lesson = topic(q.lesson);
    const question = packageQuestions(lesson.key,current.version)!.find(item=>item.id===q.id)!;
    const task = packageTask(current,q);
    assert.ok(!JSON.stringify([squarePublicQuestion(lesson,q.id),squareHelp(question,"solution")]).includes("katex-error"),q.id);
    assert.equal(task.parts.reduce((sum,p)=>sum+p.maxPoints,0),q.marks);
    if (q.fields.length) {
      assert.ok(gradeSquare(question,Object.fromEntries(q.fields.map(f=>[f.key,answer(f)]))).correct,q.id);
      assert.match(q.solution_html,/Suggested marks for written working/);
    } else {
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(question,{}).correct,false);
    }
  }
});

test("production grades exact expressions, deduplicated ordered ranges, inverse coordinates and every ordered root", () => {
  const inverse = item("inverse-linear","03-Q001");
  assert.ok(gradeSquare(inverse,{answer1:"(x-8)/5"}).correct);
  for (const bad of ["1/(5x+8)","(x-8)/4","(x-8)/(x-x)","undefined"]) assert.equal(gradeSquare(inverse,{answer1:bad}).correct,false);
  const range = item("domain-range","02-Q001");
  assert.ok(gradeSquare(range,{answer1:"-4, 76, 121"}).correct);
  for (const bad of ["76, -4, 121","-4, 76, 76, 121","-4, 121"]) assert.equal(gradeSquare(range,{answer1:bad}).correct,false);
  const reflection = item("inverse-linear","03-Q005");
  assert.ok(gradeSquare(reflection,{answer1:"(2, -3)"}).correct);
  assert.equal(gradeSquare(reflection,{answer1:"(-3, 2)"}).correct,false);
  const roots = item("combining-functions","06-Q002");
  assert.ok(gradeSquare(roots,{answer1:"-22/10",answer2:"9/5"}).correct);
  assert.equal(gradeSquare(roots,{answer1:"9/5",answer2:"-11/5"}).correct,false);
  assert.equal(gradeSquare(roots,{answer1:"-11/5"}).correct,false);
  assert.equal(item("composition","05-Q003").collection,"exam");
  assert.equal(item("inverse-restrictions","04-Q002").collection,"exam");
});

test("six Extended lessons keep legacy sections and exclude teacher question records from learner and Classroom projections", () => {
  const known = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    const baseline = studyLayout(lesson.id,before.version)!;
    const edition = studyLayout(lesson.id,current.version)!;
    assert.deepEqual(edition.study.sections.slice(0,-1).map(s=>s.id),baseline.study.sections.map(s=>s.id));
    assert.equal(edition.examples.length,baseline.examples.length+2);
    assert.ok(edition.study.sections.every(s=>s.syllabusTier==="extended"));
    assert.deepEqual(igcsePaperOptions(t),[2,4]);
    assert.equal(igcsePaperPracticeNumber(t,1),2);
    assert.equal(igcsePaperPracticeNumber(t,3),4);
    const slides = classroomLessonSlides(t.summary,edition,undefined,t.path);
    assert.ok(slides.some(s=>s.kind==="explorer"&&s.block.kind==="igcseFunctionsLab"));
    for (const paper of [2,4]) {
      const visible = squarePublicLesson(t,known,{paper});
      assert.equal(visible.questions.filter(q=>q.uid.startsWith("M4U-0580-PKG31-")).length,20);
      assert.doesNotMatch(JSON.stringify([visible,slides]),/M4U-0580-PKG31-\d{2}-[AB]\d{3}/);
    }
    assert.ok(assessments.every(p=>studyPaperSolutions(lesson.id,p.id,current.version)===undefined));
  }
  assert.deepEqual(assessments.map(p=>[p.questions.length,p.marks,p.calculatorPolicy]),[[12,28,"Non-calculator"],[12,28,"Non-calculator"]]);
});

test("Function models preserve endpoint inclusion, reflect coordinates exactly and give full inverse branches and root sets", () => {
  const defaults = (lab: FunctionsLab) => Object.fromEntries(functionsControls[lab].map(c=>[c.key,c.initial]));
  const range = (a: number) => functionsModel("domain-range",{...defaults("domain-range"),a});
  assert.equal(range(-2).result,"-5<f(x)\\leq5");
  assert.equal(range(2).result,"-3\\leq f(x)<7");
  assert.equal(range(0).result,"f(x)=1");
  assert.deepEqual(range(-2).plot!.points.map(p=>[p.at,!!p.open]),[[[-2,5],false],[[3,-5],true]]);
  const inverse = functionsModel("inverse-linear",{...defaults("inverse-linear"),u:-1.5,a:-2});
  assert.deepEqual(inverse.plot!.points.map(p=>p.at),[[-1.5,5],[5,-1.5]]);
  assert.ok(checkExact(inverse.prediction,"-3/2"));
  for (const [branch,response] of [[1,"3"],[-1,"-1"],[0,"no"]] as const) {
    const model = functionsModel("inverse-restrictions",{...defaults("inverse-restrictions"),branch});
    assert.ok(checkExact(model.prediction,response));
    assert.equal(!!model.plot!.curves.find(c=>c.kind==="inverse"),branch!==0);
  }
  const order = (order: number) => functionsModel("composition",{...defaults("composition"),order});
  assert.equal(order(0).prediction.expected,"9");
  assert.equal(order(1).prediction.expected,"48");
  const roots = functionsModel("combining-functions",{...defaults("combining-functions"),a:-2});
  assert.ok(checkExact(roots.prediction,"2, -1"));
  for (const wrong of ["2","2,-1,-1","2,1"]) assert.equal(checkExact(roots.prediction,wrong),false);
});
