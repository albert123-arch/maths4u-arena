import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { checkManipulationPrediction, manipulationPrediction } from "../src/lib/igcse-manipulation-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, paperPracticePath } from "../src/lib/square-model";

const previous = contentPackage("0580-algebraic-manipulation","1.0.0");
const current = contentPackage(previous.key,"1.1.0");
const topic = (key:string) => packageTopic("igcse-0580-manipulation-"+key,current.version)!;
const id = (number:string) => "ig0580-new-ch20-v1-"+number;
const core = new Set(["collect-like-terms","single-brackets","double-brackets","common-factors"]);

test("eight lessons retain all 240 existing tasks and import 90 verified distinct practice items",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,240),previous.questions);
  const added = current.questions.slice(240);
  assert.deepEqual(added.reduce((counts,item)=>{
    const form = item.fields[0]?.form ?? (item.fields.length ? "choice" : "written");
    counts[form] = (counts[form] ?? 0)+1;
    return counts;
  },{} as Record<string,number>),{choice:24,collected:22,factorised:15,"completed-square":5,written:24});
  let multipart = 0;
  for (const item of added) {
    assert.deepEqual(item.paper_numbers,core.has(item.lesson) ? [1,2,3,4] : [2,4]);
    const lesson = topic(item.lesson);
    const source = packageQuestions(lesson.key,current.version)!.find(q=>q.id===item.id)!;
    const dto = squarePublicQuestion(lesson,item.id);
    assert.ok(dto);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    if (item.fields.length) assert.equal(gradeSquare(source,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    if (item.parts.length>1) {
      multipart++;
      assert.match(dto.prompt,/<ol class="parts"/);
      assert.deepEqual(dto.partMarks,[{label:"a",marks:3},{label:"b",marks:3}]);
      assert.equal(item.fields.length,0);
    }
  }
  assert.equal(multipart,8);
});

test("checkpoint and practice grading distinguish equivalent answers from the requested form",()=>{
  for (const [lesson,number,valid,invalid] of [
    ["single-brackets","041",["40-15x","-15x+40"],["-5(3x-8)","40-10x-5x","-15x-40"]],
    ["double-brackets","047",["x²+4x-21",String.raw`x^{2}+4x-21`],["(x+7)(x-3)","x²-3x+7x-21"]],
    ["common-factors","053",["7y(3y-5)","(5-3y)(-7y)"],["21y²-35y","y(21y-35)","7(3y²-5y)"]],
    ["grouping-identities","057",["(5x+4)(5x-4)","(4-5x)(-5x-4)"],["25x²-16","(5x-4)^2"]],
    ["grouping-identities","061",["(x+y)(2b+3a)"],["3ax+3ay+2bx+2by","3a(x+y)+2b(x+y)"]],
    ["quadratic-cubic-factors","066",["x(x+7)(x-2)"],["x(x²+5x-14)","x³+5x²-14x"]],
    ["complete-square","074",["(x+5/2)^2-13/4","(x+2.5)^2-3.25"],["x²+5x+3","(2x+5)^2/4-13/4"]],
    ["complete-square","075",["2(x+3)^2-19","-19+2(x+3)^2"],["2x²+12x-1","2(x+3)(x+3)-19"]],
  ] as const) {
    const t = topic(lesson);
    const item = packageQuestions(t.key,current.version)!.find(q=>q.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(item,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(item,{answer}).correct,false,number+"/"+answer);
  }
  const lesson = topic("common-factors").lessonId;
  assert.equal(gradeStudyCheck(lesson,lesson+"-hcf-check",{answer:"6(3x+5)"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(lesson,lesson+"-hcf-check",{answer:"3(6x+10)"},current.version)?.status,"retry");
  assert.equal(checkExact({key:"legacy",label:"Expression",type:"polynomial",variables:["x"],expected:"x^2+4x-21"},"(x+7)(x-3)"),true);
});

test("paper modes separate tiers while every lesson retains its examples, revision and Classroom model",()=>{
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const models = new Set<string>();
  let examples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[1,2,3,4]);
    for (const paper of [1,2,3,4]) {
      const available = core.has(lesson.key) || paper===2 || paper===4;
      const expected = available ? current.questions.filter(q=>q.lesson===lesson.key).length : 0;
      assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,expected);
      assert.equal(paperPracticePath(t,paper),available ? t.path : topic("common-factors").path);
    }
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    const slides = classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    assert.ok(slides.some(s=>s.kind==="explorer" && s.block.kind==="manipulationLab"),lesson.key);
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    examples += layout.examples.length-earlier.examples.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="manipulationLab") {
        models.add(block.lab);
        assert.equal(section.syllabusTier,core.has(lesson.key) ? "core" : "extended");
      }
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(examples,32);
  assert.equal(models.size,10);
  for (const paper of [1,2,3,4]) {
    const extended = paper===2 || paper===4;
    const page = squarePublicLesson(topic("common-factors"),visible,{paper});
    const sections = page.study!.sections.filter(s=>s.id.startsWith("0580-manipulation-test-"));
    assert.deepEqual(sections.map(s=>s.id),extended ? ["0580-manipulation-test-A","0580-manipulation-test-B"] : ["0580-manipulation-test-A"]);
    for (const section of sections) {
      const block = section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(section.minutes,40);
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
    const mixed = page.study!.sections.find(s=>s.id==="0580-manipulation-mixed")!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,extended ? 66 : 34);
  }
});

test("models handle cancellation, primitive factors and the non-monic vertex",()=>{
  const collect = manipulationPrediction("like",{a:-6,b:6,c:0});
  assert.equal(collect.answer,"0");
  assert.ok(!checkManipulationPrediction(collect,"-6x+6x"));
  const factors = manipulationPrediction("diffsquare",{a:6,b:4});
  assert.ok(checkManipulationPrediction(factors,"4(3x-2y)(3x+2y)"));
  assert.ok(!checkManipulationPrediction(factors,"(6x-4y)(6x+4y)"));
  const vertex = manipulationPrediction("vertex",{a:"-3",h:0,k:-8});
  assert.ok(checkManipulationPrediction(vertex,"-3(x+0)^2-8"));
  assert.ok(!checkManipulationPrediction(vertex,"-3x*x-8"));
});
