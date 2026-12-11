import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyPaperSolutions, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { validatePackageSvg } from "../src/lib/content-package-svg";
import { checkInequalitiesPrediction, inequalitiesPrediction, satisfiesBoundary, shadedHalfPlane } from "../src/lib/igcse-inequalities-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous=contentPackage("0580-algebra-inequalities","1.0.0");
const current=contentPackage(previous.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-inequalities-"+key,current.version)!;
const id=(number:string)=>"ig0580-new-ch24-v1-"+number;

test("six routes retain their existing tasks and attach the correct figures to distinct new items",async()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,180),previous.questions);
  const added=current.questions.slice(180);
  assert.equal(added.length,89);
  assert.equal(added.filter(q=>q.fields[0]?.type==="choice").length,24);
  assert.equal(added.filter(q=>q.fields.length && q.fields[0].type!=="choice").length,24);
  assert.equal(added.filter(q=>!q.fields.length).length,41);
  assert.equal(added.filter(q=>q.title==="Short answer · written review" && !q.fields.length).length,17);
  assert.ok(!added.some(q=>q.id===id("071")));
  const assets=await readPackageAssets(current);
  assert.equal(assets.filter(({asset})=>asset.role==="STATEMENT").length,24);
  assert.equal(assets.filter(({asset})=>asset.role==="SOLUTION").length,12);
  let multipart=0;
  for(const item of added){
    const t=topic(item.lesson);
    const source=packageQuestions(t.key,current.version)!.find(q=>q.id===item.id)!;
    const dto=squarePublicQuestion(t,item.id)!;
    assert.ok(dto,item.id);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    for(const field of item.fields){
      const answer=field.igcse_format?.kind==="set-values" ? JSON.parse(String(field.expected)).join(",") : String(field.expected);
      assert.ok(gradeSquare(source,{answer}).correct,item.id);
    }
    if(item.parts.length>1){
      multipart++;
      assert.match(dto.prompt,/<ol class="parts"/);
      assert.equal(dto.partMarks?.reduce((sum,part)=>sum+part.marks,0),item.marks);
      assert.equal(item.fields.length,0);
    }
  }
  assert.equal(multipart,4);
  const drawing=added.find(q=>q.id===id("079"))!;
  const [statement,solution]=assets.filter(({asset})=>asset.question_uid===drawing.id);
  assert.ok(drawing.prompt_html.includes(statement.asset.file_id));
  assert.ok(!drawing.prompt_html.includes(solution.asset.file_id));
  assert.ok(drawing.solution_html.includes(solution.asset.file_id));
  assert.equal(drawing.fields.length,0);
});

test("exact endpoints, strict bounds and complete integer sets are preserved in grading",()=>{
  for(const [key,number,valid,invalid] of [
    ["one-sided-number-line","035",["x>1","1<x","(1,inf)"],["x>=1","x<1","(1,5)"]],
    ["bounded-number-line","047",["1<x<=6","6>=x>1","(1,6]"],["[1,6]","1<x<6","x>1"]],
    ["solving-linear","055",["x>=3/2","[1.5,inf)","3/2<=x"],["x>1.5","x>=1.49","x<=3/2"]],
    ["chained-inequalities","068",["0<=x<=6","x>=0 and x<=6"],["0<x<=6","0<=x<6","0<=x or x<=6"]],
    ["bounded-number-line","036",["2,3,4,5,6","{6,4,5,2,3}"],["[2,6]","1,2,3,4,5,6","2,3,4,5"]],
  ] as const){
    const q=packageQuestions(topic(key).key,current.version)!.find(v=>v.id===id(number))!;
    for(const answer of valid)assert.ok(gradeSquare(q,{answer}).correct,number+"/"+answer);
    for(const answer of invalid)assert.equal(gradeSquare(q,{answer}).correct,false,number+"/"+answer);
  }
  const t=topic("solving-linear");
  assert.equal(gradeStudyCheck(t.lessonId,t.lessonId+"-ineq-flip-check",{answer:"x<=-2"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(t.lessonId,t.lessonId+"-ineq-flip-check",{answer:"x>=-2"},current.version)?.status,"retry");
});

test("Core filters and both exam modes disclose completed figures only in the solution response",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  for(const key of ["solving-linear","chained-inequalities","graph-one-boundary","graph-regions"]){
    const t=topic(key);
    for(const paper of [1,3]){
      assert.match(paperPracticePath(t,paper),/bounded-number-line$/);
      assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    }
  }
  const bounded=topic("bounded-number-line"), initial=topic("one-sided-number-line");
  for(const paper of [1,2,3,4]){
    const isCore=paper%2===1;
    const book=squarePublicLesson(bounded,visible,{paper}).study!.sections;
    const tests=book.filter(s=>s.id.startsWith("0580-inequalities-test-"));
    assert.equal(tests.length,isCore?1:2);
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(section.minutes,40);
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution && !q.solutionGraphic));
      const review=studyPaperSolutions(bounded.lessonId,block.id,current.version)!;
      const figures=Object.values(review).flatMap(q=>q.solutionGraphic?[q.solutionGraphic]:[]);
      assert.equal(figures.length,block.id.endsWith("-A")?3:1);
      for(const figure of figures)validatePackageSvg(Buffer.from(figure.svgBase64,"base64"),figure.width,figure.height);
    }
    const mixed=book.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,isCore?12:30);
    const diagnostic=squarePublicLesson(initial,visible,{paper}).study!.sections.find(s=>s.id.endsWith("-diagnostic"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(diagnostic.questions.length,isCore?5:10);
  }
});

test("all seven models appear in Classroom and equality is represented consistently",()=>{
  let models=0,examples=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key);
    const layout=studyLayout(lesson.id,current.version)!;
    const earlier=studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    examples+=layout.examples.length-earlier.examples.length;
    const slides=classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    for(const slide of slides)if(slide.kind==="explorer" && slide.block.kind==="inequalitiesLab"){
      const {lab,controls}=slide.block;
      const prediction=inequalitiesPrediction(lab,Object.fromEntries(controls.map(c=>[c.key,c.value])));
      assert.ok(checkInequalitiesPrediction(prediction,prediction.expected),lab);
      assert.equal(checkInequalitiesPrediction(prediction,"0/0"),false,lab);
      models++;
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(models,7);
  assert.equal(examples,24);
  const strict={a:1,b:1,c:4,op:"<"} as const;
  const inclusive={...strict,op:"≤"} as const;
  assert.equal(satisfiesBoundary(strict,[1,3]),false);
  assert.equal(satisfiesBoundary(inclusive,[1,3]),true);
  assert.deepEqual(shadedHalfPlane(strict),shadedHalfPlane(inclusive));
  const empty=inequalitiesPrediction("ineq-integers",{L:1,w:1,lo:"open",hi:"open"});
  assert.ok(checkInequalitiesPrediction(empty,"0"));
});
