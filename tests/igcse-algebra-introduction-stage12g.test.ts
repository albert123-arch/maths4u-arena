import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkIntroAlgebraPrediction, introAlgebraPrediction } from "../src/lib/igcse-intro-algebra-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions } from "../src/lib/square-model";

const previous = contentPackage("0580-algebra-introduction","1.0.0");
const current = contentPackage(previous.key,"1.1.0");
const topic = (key: string) => packageTopic("igcse-0580-intro-algebra-"+key,current.version)!;
const id = (number: string) => "ig0580-new-ch19-v1-"+number;

test("three algebra lessons retain all 90 existing tasks and add the 90 distinct practice items", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,90),previous.questions);
  const additions = current.questions.slice(90);
  assert.deepEqual(additions.reduce((counts,item)=>{
    const type = item.fields[0]?.type ?? "written";
    counts[type] = (counts[type] ?? 0)+1;
    return counts;
  },{} as Record<string,number>),{choice:24,polynomial:14,number:28,written:24});
  for (const item of additions) {
    assert.deepEqual(item.paper_numbers,[1,2,3,4]);
    const lesson = topic(item.lesson);
    const source = packageQuestions(lesson.key,current.version)!.find(q=>q.id===item.id)!;
    const dto = squarePublicQuestion(lesson,item.id);
    assert.ok(dto);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    if (item.fields.length) assert.equal(gradeSquare(source,{answer:String(item.fields[0].expected)}).correct,true,item.id);
  }
  for (const number of ["097","098","099","100"]) {
    const item = additions.find(q=>q.id===id(number))!;
    const question = squarePublicQuestion(topic(item.lesson),item.id)!;
    assert.match(question.prompt,/<ol class="parts"/);
    assert.deepEqual(question.partMarks,[{label:"a",marks:3},{label:"b",marks:3}]);
    assert.equal(item.fields.length,0);
  }
});

test("expression checks accept equivalent polynomials and substitution keeps exact signed answers", () => {
  for (const [lesson,number,valid,invalid] of [
    ["letters","035",["7k+3","3+7*k"],["7(k+3)","7n+3","7k+3+(k-k)/k"]],
    ["letters","036",["(n-6)/4","n/4-3/2"],["n/4-6","n-6/4"]],
    ["letters","037",["(x-5)^2","x²-10x+25"],["x²-25","(x+5)^2"]],
    ["letters","048",["(a+b+c)/3","a/3+b/3+c/3"],["(a+b)/3+c","(a+b+d)/3"]],
    ["substitution","056",["-5/4","−1.25"],["-1.3","5/4","-3/2"]],
    ["formulae","069",["49","98/2"],["2940","4.9","49.1"]],
  ] as const) {
    const t = topic(lesson);
    const question = packageQuestions(t.key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
  const lesson = topic("letters").lessonId;
  const checkpoint = lesson+"-language-check";
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"(n-6)/4"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(lesson,checkpoint,{answer:"n/4-6"},current.version)?.status,"retry");
});

test("Classroom, all paper modes and the revision sheets use the new study edition", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[1,2,3,4]);
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    const slides = classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    assert.ok(slides.some(slide=>slide.kind==="explorer" && slide.block.kind==="introAlgebraLab"),lesson.key);
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    addedExamples += layout.examples.length-earlier.examples.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="introAlgebraLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    const revision = studyRevision(lesson.id,current.version)!;
    const earlierRevision = studyRevision(lesson.id,previous.version)!;
    assert.ok(!JSON.stringify(revision).includes("katex-error"),lesson.key);
    assert.ok(revision.body.startsWith(earlierRevision.body));
    assert.doesNotMatch(revision.body,/## |Avoid:|Exam tip:/);
  }
  assert.equal(addedExamples,12);
  assert.deepEqual([...labs],["language","coefficient","substitution","sign-square","formula"]);
  for (const paper of [1,2,3,4]) {
    const formulae = topic("formulae");
    const page = squarePublicLesson(formulae,visible,{paper});
    assert.equal(page.questions.length,current.questions.filter(q=>q.lesson==="formulae").length);
    const tests = page.study!.sections.filter(s=>s.id.startsWith("0580-intro-algebra-test-"));
    assert.equal(tests.length,2);
    for (const section of tests) {
      assert.equal(section.minutes,40);
      const block = section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
  }
});

test("the models distinguish operation order, grouping and half-unit answers", () => {
  const language = introAlgebraPrediction("language",{a:3,b:4,order:"add then multiply"});
  assert.ok(checkIntroAlgebraPrediction(language,"3x+12"));
  assert.ok(!checkIntroAlgebraPrediction(language,"3x+4"));
  assert.equal(introAlgebraPrediction("coefficient",{a:0,b:-1,c:0,ask:"x² coefficient"}).answer,"0");
  assert.equal(introAlgebraPrediction("substitution",{a:-3,b:-2,c:2}).answer,"20");
  assert.equal(introAlgebraPrediction("sign-square",{x:-4,form:"-x²"}).answer,"-16");
  assert.equal(introAlgebraPrediction("sign-square",{x:-4,form:"(-x)²"}).answer,"16");
  const area = introAlgebraPrediction("formula",{a:4,b:5,h:3});
  assert.ok(checkIntroAlgebraPrediction(area,"27/2"));
  assert.ok(!checkIntroAlgebraPrediction(area,"13.6"));
});
