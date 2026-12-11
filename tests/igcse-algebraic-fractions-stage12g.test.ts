import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { algebraicFractionsPrediction, checkAlgebraicFractionsPrediction } from "../src/lib/igcse-algebraic-fractions-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const previous = contentPackage("0580-algebraic-fractions","1.0.0");
const current = contentPackage(previous.key,"1.1.0");
const topic = (key:string) => packageTopic("igcse-0580-af-"+key,current.version)!;
const id = (number:string) => "ig0580-new-ch21-v1-"+number;

test("the four routes retain 120 existing tasks and add the 89 distinct Extended items",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual(added.reduce((counts,item)=>{
    const format = item.fields[0]?.form ?? (item.fields.length ? "choice" : "written");
    counts[format] = (counts[format] ?? 0)+1;
    return counts;
  },{} as Record<string,number>),{choice:24,"reduced-fraction":41,written:24});
  assert.ok(added.every(item=>item.id!==id("035")));
  let multipart = 0;
  for (const item of added) {
    assert.deepEqual(item.paper_numbers,[2,4]);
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
  assert.equal(multipart,4);
});

test("the exact grader checks a single reduced fraction and permits equivalent factors and signs",()=>{
  for (const [lesson,number,valid,invalid] of [
    ["factorise-and-restrict","038",["2p/(5q)","(-2p)/(-5q)",String.raw`\frac{2p}{5q}`],["2p/5q","4p/(10q)","2p/5/q","2p/0"]],
    ["factorise-and-restrict","039",["3x+2","2+3x"],["(27x²+18x)/(9x)","(6x+4)/2","3x+4/2"]],
    ["multiply-and-divide","046",["21/10","-(21/(-10))"],["42/20","2.1","21x/(10x)","(42/2)/10"]],
    ["numerical-denominators","057",["(x+2y)/8",String.raw`\frac{x+2y}{8}`],["x/8+y/4","x+2y/8","(2x+4y)/16"]],
    ["algebraic-denominators","059",["(7x+1)/((x+3)(x-1))","(-7x-1)/(-x²-2x+3)"],["7x+1/(x²+2x-3)","(7x+1)/x²+2x-3","(5/(x+3))+(2/(x-1))"]],
    ["factorise-and-restrict","067",["(x+7)/(x+3)","(7+x)/(3+x)"],["x(x+7)/(x(x+3))","(x+7)/(x+3)*(x-1)/(x-1)"]],
  ] as const) {
    const t = topic(lesson);
    const question = packageQuestions(t.key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
  const lesson = topic("factorise-and-restrict").lessonId;
  const checkpoint = lesson+"-quadratic-check";
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"(x+7)/(x+3)"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"(x²+7x)/(x²+3x)"},current.version)?.status,"retry");
  assert.equal(checkExact({key:"legacy",label:"Expression",type:"expression",variables:["x"],expected:"(x+7)/(x+3)"},"x(x+7)/(x(x+3))"),true);
});

test("original exclusions and both gated tests remain visible on the Extended routes",()=>{
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const models = new Set<string>();
  let examples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[2,4]);
    assert.equal(igcsePaperPracticeNumber(t,1),2);
    assert.equal(igcsePaperPracticeNumber(t,3),4);
    for (const paper of [1,3]) assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    examples += layout.examples.length-earlier.examples.length;
    assert.ok(classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice").some(s=>s.kind==="explorer" && s.block.kind==="algebraicFractionsLab"));
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="algebraicFractionsLab") {
        assert.equal(section.syllabusTier,"extended");
        models.add(block.lab);
      }
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(examples,16);
  assert.equal(models.size,7);
  const t = topic("factorise-and-restrict");
  const question = packageQuestions(t.key,current.version)!.find(q=>q.id===id("067"))!;
  assert.match(question.solution_html,/x\\ne 0,-3/);
  for (const paper of [2,4]) {
    const page = squarePublicLesson(t,visible,{paper});
    const sections = page.study!.sections.filter(s=>s.id.startsWith("0580-algebraic-fractions-test-"));
    assert.equal(sections.length,2);
    for (const section of sections) {
      const block = section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(section.minutes,40);
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
    const mixed = page.study!.sections.find(s=>s.id==="0580-algebraic-fractions-mixed")!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,65);
  }
});

test("models preserve divisor exclusions, repeated roots and cancelled poles",()=>{
  const quotient = algebraicFractionsPrediction("multiply-divide",{a:6,b:5,c:3,d:4,op:"divide"});
  const product = algebraicFractionsPrediction("multiply-divide",{a:6,b:5,c:3,d:4,op:"multiply"});
  assert.deepEqual(quotient.exclusions,[0]);
  assert.equal(product.exclusions,undefined);
  assert.ok(checkAlgebraicFractionsPrediction(quotient,"8/5"));
  assert.ok(checkAlgebraicFractionsPrediction(product,"9x²/10"));
  const cancelled = algebraicFractionsPrediction("quadratic",{r:-2,s:5,t:5});
  assert.ok(checkAlgebraicFractionsPrediction(cancelled,"1"));
  assert.deepEqual(cancelled.exclusions,[-2,5]);
  const repeated = algebraicFractionsPrediction("variable-lcd",{a:3,b:5,r:2,s:2});
  assert.ok(checkAlgebraicFractionsPrediction(repeated,"(3x-1)/(x-2)^2"));
  assert.deepEqual(repeated.exclusions,[2]);
});
