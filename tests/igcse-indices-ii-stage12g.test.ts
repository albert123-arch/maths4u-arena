import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { renderContent } from "../src/lib/content";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkIndicesIIPrediction, indicesIIPrediction } from "../src/lib/igcse-indices-ii-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous = contentPackage("0580-algebra-indices-ii","1.0.0");
const current = contentPackage(previous.key,"1.1.0");
const topic = (key:string) => packageTopic("igcse-0580-indices-ii-"+key,current.version)!;
const id = (number:string) => "ig0580-new-ch22-v1-"+number;

test("the five routes retain their entire historical bank and add only distinct tasks",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,150),previous.questions);
  const added = current.questions.slice(150);
  assert.equal(added.length,88);
  assert.equal(added.filter(q=>q.fields[0]?.type==="choice").length,23);
  assert.equal(added.filter(q=>q.fields[0]?.type==="number").length,41);
  assert.equal(added.filter(q=>!q.fields.length).length,24);
  assert.ok(!added.some(q=>[id("034"),id("055")].includes(q.id)));
  let multipart = 0;
  for (const item of added) {
    const t = topic(item.lesson);
    const source = packageQuestions(t.key,current.version)!.find(q=>q.id===item.id)!;
    const dto = squarePublicQuestion(t,item.id)!;
    assert.ok(dto);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    if (item.fields.length) assert.ok(gradeSquare(source,{answer:String(item.fields[0].expected)}).correct,item.id);
    if (item.parts.length > 1) {
      multipart++;
      assert.match(dto.prompt,/<ol class="parts"/);
      assert.equal(dto.partMarks?.reduce((sum,part)=>sum+part.marks,0),item.marks);
      assert.equal(item.fields.length,0);
    }
  }
  assert.equal(multipart,4);
  for (const item of [
    String.raw`<p>Compare \(-2^4\) and (-2)^4.</p>`,
    String.raw`<p>\(x^3\) × \(y^2\) = (xy)^5</p>`,
    String.raw`<p>Square first: (−5)²=25. Invert: \(1/25\).</p>`,
  ]) {
    assert.ok(!renderContent(item).replace(/<annotation[^>]*>.*?<\/annotation>/g,"").match(/\)[\^²]|katex-error/),item);
  }
});

test("exact coefficients and signed or fractional exponents grade through practice and checkpoints",()=>{
  for (const [key,number,valid,invalid] of [
    ["products-quotients","076",["(4/5)x⁻²y⁻¹","4/(5yx^2)",String.raw`\frac{4}{5x^{2}y}`],
      ["4/5x²y","4/(5x²y)+0","4/(5x²z)","4/(5x²y)*0^0"]],
    ["algebraic-fractional","038",["12x^(-3/2)","12/sqrt(x^3)",String.raw`\frac{12}{\sqrt{x^3}}`],
      ["12x^(-2/3)","12/x^1.49","12/x^(3/0)","12/x^3/2"]],
    ["zero-negative-powers","037",["81x¹⁶","81x^16"],["27x^16","81x^64","81x^16/0"]],
    ["common-base-equations","044",["1/4","0.25"],["0.2499","4","1/4,1"]],
  ] as const) {
    const question = packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(number))!;
    for (const answer of valid) assert.ok(gradeSquare(question,{answer}).correct,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
  const lesson = topic("algebraic-fractional").lessonId;
  const checkpoint = lesson+"-idx-root-check";
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"12/x^(3/2)"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"12/x^2"},current.version)?.status,"retry");
});

test("the Core paper pool excludes Extended items and keeps Test A and its solution gate",()=>{
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const key of ["algebraic-fractional","common-base-equations"]) {
    const t = topic(key);
    for (const paper of [1,3]) {
      assert.notEqual(paperPracticePath(t,paper),t.path);
      const view = squarePublicLesson(t,visible,{paper});
      assert.equal(view.questions.length,0);
      assert.ok(view.study!.sections.every(s=>s.syllabusTier!=="extended"));
    }
  }
  const t = topic("direct-index-equations");
  for (const paper of [1,2,3,4]) {
    const page = squarePublicLesson(t,visible,{paper});
    const book = page.study!.sections;
    const tests = book.filter(s=>s.id.startsWith("0580-indices-ii-test-"));
    assert.equal(tests.length,paper%2 ? 1 : 2);
    for (const section of tests) {
      const block = section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(section.minutes,40);
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
    const mixed = book.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,paper%2 ? 20 : 29);
  }
  const first = topic("zero-negative-powers");
  for (const [paper,count] of [[1,8],[2,10]]) {
    const diagnostic = squarePublicLesson(first,visible,{paper}).study!.sections.find(s=>s.id.endsWith("-diagnostic"))!;
    const block = diagnostic.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(block.questions.length,count);
  }
});

test("all six models appear in Classroom and handle the boundary controls exactly",()=>{
  let models = 0, examples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    examples += layout.examples.length-earlier.examples.length;
    const slides = classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    for (const slide of slides) if (slide.kind==="explorer" && slide.block.kind==="indicesIILab") {
      const {lab,controls} = slide.block;
      const prediction = indicesIIPrediction(lab,Object.fromEntries(controls.map(c=>[c.key,c.value])));
      assert.ok(checkIndicesIIPrediction(prediction,prediction.answer));
      assert.equal(checkIndicesIIPrediction(prediction,"0/0"),false);
      models++;
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(models,6);
  assert.equal(examples,20);
  assert.ok(checkIndicesIIPrediction(indicesIIPrediction("idx-stair",{b:6,n:0}),"1"));
  assert.ok(checkIndicesIIPrediction(indicesIIPrediction("idx-cancel",{a:6,b:8,m:-5,n:8,op:"divide"}),"3/(4x^13)"));
  assert.ok(checkIndicesIIPrediction(indicesIIPrediction("idx-affine",{b:4,p:4,h:-5}),"-5/3"));
});
