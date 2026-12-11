import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyPaperSolutions, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { sameExponentialSequence } from "../src/lib/igcse-exponential-sequence-answer";
import { sequencesControls, sequencesModel } from "../src/lib/igcse-sequences-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous=contentPackage("0580-sequences","1.0.0");
const current=contentPackage(previous.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-sequences-"+key,current.version)!;
const id=(number:string)=>"M4U-0580-PKG25-"+number;

test("all six existing routes and 180 mapped tasks remain intact and the 120 additions use valid final keys",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,180),previous.questions);
  const added=current.questions.slice(180);
  assert.equal(added.length,120);
  assert.equal(added.filter(q=>q.fields[0]?.type==="choice").length,0);
  assert.equal(added.filter(q=>q.fields.length).length,116);
  assert.equal(added.filter(q=>!q.fields.length).length,4);
  for(const q of added){
    const t=topic(q.lesson);
    const item=packageQuestions(t.key,current.version)!.find(v=>v.id===q.id)!;
    const visible=squarePublicQuestion(t,q.id)!;
    assert.ok(visible,q.id);
    assert.ok(!JSON.stringify([visible,squareHelp(item,"solution"),squareMarkingRows(item)]).includes("katex-error"),q.id);
    assert.equal(q.parts.flatMap(p=>p.marking_criteria).reduce((sum,c)=>sum+c.marks,0),q.marks);
    const f=q.fields[0], task=packageTask(current,q);
    if(f){
      const answer=f.igcse_format?.kind==="ordered-values"?JSON.parse(String(f.expected)).join(","):String(f.expected);
      assert.ok(gradeSquare(item,{answer}).correct,q.id);
      assert.equal(task.parts[0].maxPoints,1);
    } else {
      assert.equal(task.parts[0].kind,"MANUAL");
      assert.equal(task.parts[0].maxPoints,q.marks);
      assert.ok(q.parts[0].marking_criteria.some(c=>c.code==="R1"));
    }
  }
});

test("polynomial, ordered and exponential finals are exact without awarding reasoning marks",()=>{
  for(const [key,number,valid,invalid] of [
    ["patterns","01-Q001",["7,5","14/2;5.0"],["5,7","7","7,5,3"]],
    ["higher-differences","04-Q001",["n(2n+3)-4","-4+n(3+2n)"],["2n²+3n","n(2n+3)-3.999"]],
    ["exponential","05-Q011",["6*(-2)^(n-1)","T_n=-3*(-2)^n",String.raw`\frac{6(-2)^n}{-2}`],
      ["6*2^(n-1)","6*(-2)^n","6*(-2)^(n-1)+0.001","6*(-2)^(n-1)+n"]],
    ["exponential","05-Q016",["6*4^(n-1)","3/2*4^n","6*16^((n-1)/2)"],["6*4^n","6*2^(n-1)","(3/2)*(-4)^n"]],
  ] as const){
    const q=packageQuestions(topic(key).key,current.version)!.find(v=>v.id===id(number))!;
    for(const input of valid)assert.ok(gradeSquare(q,{answer:input}).correct,number+"/"+input);
    for(const input of invalid)assert.equal(gradeSquare(q,{answer:input}).correct,false,number+"/"+input);
  }
  assert.ok(sameExponentialSequence("-3*2^n*(-1)^n","-3*(-2)^n"));
  assert.ok(sameExponentialSequence("8*4^n/2^n+5","8*2^n+5"));
  assert.equal(sameExponentialSequence("3*2^n+(2^n-2)/(2^n-2)-1","3*2^n"),false);
  assert.equal(sameExponentialSequence("3*2^n+0^0-1","3*2^n"),false);
  assert.equal(sameExponentialSequence("3*(-2)^(n/2)","3*(-2)^n"),false);
  assert.equal(sameExponentialSequence("3*2^(999n)","3*2^n"),false);
  const t=topic("exponential"), checkpoint=t.lessonId+"-owner-check";
  assert.equal(gradeStudyCheck(t.lessonId,checkpoint,{answer:"5*4^(n-1)+5"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(t.lessonId,checkpoint,{answer:"5*4^(n-1)-5"},current.version)?.status,"retry");
});

test("paper filters keep the authored 27- and 29-mark tests distinct with gated solutions",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  for(const key of ["higher-differences","exponential","combined-sequences"]){
    const t=topic(key);
    for(const paper of [1,3]){
      assert.notEqual(paperPracticePath(t,paper),t.path);
      assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    }
  }
  const linear=topic("linear-nth");
  for(const paper of [1,2,3,4]){
    const core=paper%2===1;
    const sections=squarePublicLesson(linear,visible,{paper}).study!.sections;
    const tests=sections.filter(s=>s.id.startsWith("0580-sequences-test-"));
    assert.equal(tests.length,core?1:2);
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(block.questions.length,12);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),block.id.endsWith("-A")?27:29);
      assert.ok(block.gated && block.questions.every(q=>!q.solution && !q.marking));
      assert.equal(Object.keys(studyPaperSolutions(linear.lessonId,block.id,current.version)!).length,12);
    }
    const mixed=sections.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,core?15:30);
  }
});

test("six Classroom models retain worked examples and display exact terms and differences",()=>{
  let count=0,examples=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key);
    const layout=studyLayout(lesson.id,current.version)!;
    const before=studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,before.examples.length),before.examples);
    examples+=layout.examples.length-before.examples.length;
    for(const slide of classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice")){
      if(slide.kind!=="explorer" || slide.block.kind!=="sequencesLab")continue;
      const lab=slide.block.lab, model=sequencesModel(lab,Object.fromEntries(sequencesControls[lab].map(c=>[c.key,c.value])));
      assert.ok(model.columns.every(c=>c.values.length===7));
      assert.ok(model.rule);
      count++;
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(count,6);
  assert.equal(examples,12);
  const cubic=sequencesModel("differences",{p:"Cubic",a:3,b:-2,c:4,d:-2});
  assert.deepEqual(cubic.columns.find(c=>c.label==="Third")!.values,[null,null,null,18,18,18,18]);
  const shifted=sequencesModel("exponential",{a:3,r:-2,c:5});
  assert.deepEqual(shifted.columns.find(c=>c.label==="Term")!.values,[8,-1,17,-19,53,-91,197]);
  const adjacent=sequencesModel("combined",{a:2,b:3,c:0,mode:"Difference of adjacent terms"});
  assert.deepEqual(adjacent.columns.at(-1)!.values,[9,15,21,27,33,39,45]);
});
