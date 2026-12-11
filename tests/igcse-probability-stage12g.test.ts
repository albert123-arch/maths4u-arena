import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { DomUtils, parseDocument } from "htmlparser2";
import papers from "../content/original/0580/probability-stage12g-assessments.json";
import bank from "../content/original/0580/probability-stage12g-bank.json";
import study from "../content/original/0580/probability-stage12g-study.json";
import { studyLayout } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic, packageQuestions } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { gradeProbabilityDiagram, matchesProbabilityValue, probabilityOutcomes } from "../src/lib/igcse-probability-answer";
import { probabilityFraction, twoDrawModel } from "../src/lib/igcse-probability-model";
import { gradeSquare, squareHelp, squarePublicQuestion, squarePublicLesson } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";
import { automaticPoints } from "../src/lib/works";

const baseline=contentPackage("0580-probability","1.0.0"), edition=contentPackage(baseline.key,"1.1.0");
const topic=(key:string)=>packageTopic(`igcse-0580-prob-${key}`,edition.version)!;
const added=edition.questions.slice(baseline.questions.length);

test("all nine lesson mappings and 270 existing questions survive and every new key passes production grading", async()=>{
  assert.deepEqual(edition.lessons,baseline.lessons);
  assert.deepEqual(edition.questions.slice(0,270),baseline.questions);
  assert.deepEqual(edition.assets?.slice(0,282),baseline.assets);
  assert.equal((await readPackageAssets(edition)).length,427);
  assert.equal(added.length,195);
  assert.equal(added.filter(q=>q.collection==="exam").length,5);
  let diagrams=0;
  for(const row of added){
    const t=topic(row.lesson), q=packageQuestions(t.key,t.version)!.find(q=>q.id===row.id)!;
    const dto=squarePublicQuestion(t,q.id)!;
    assert.doesNotMatch(JSON.stringify([dto,squareHelp(q,"solution")]),/katex-error/);
    const task=packageTask(edition,row);
    assert.equal(task.parts.reduce((sum,p)=>sum+p.maxPoints,0),q.marks);
    if(row.collection==="exam") {
      assert.equal(task.parts[0].kind,"MANUAL");
      continue;
    }
    const format=q.fields[0].igcse_format;
    if(format?.kind==="probability-diagram"){
      diagrams++;
      assert.deepEqual(dto.fields[0].probabilityDiagram,format.diagram);
      assert.doesNotMatch(JSON.stringify(dto),/"(?:target|expected|oracle|answer)":/);
      const key=JSON.parse(String(q.fields[0].expected));
      assert.equal(new Set(key.target).size,key.target.length);
      assert.ok(key.target.every((id:string)=>probabilityOutcomes(format.diagram).some(o=>o.id===id)));
      assert.ok(gradeSquare(q,{"probability-diagram":JSON.stringify({slots:key.slots,selected:[...key.target].reverse(),answer:key.answer,confirmed:true})}).correct,q.id);
      assert.deepEqual(task.parts.map(p=>p.maxPoints),[key.entryMarks+1,2]);
      assert.equal(task.parts[1].kind,"MANUAL");
    } else {
      assert.ok(gradeSquare(q,Object.fromEntries(q.fields.map(f=>[f.key,f.expected as string]))).correct,q.id);
      assert.equal(task.parts.at(-1)?.kind,"MANUAL");
    }
  }
  assert.equal(diagrams,145);
});

test("equivalent exact forms, probability bounds and count rules",()=>{
  for(const s of ["2/4",".5","0.500","50%"," 50.0 % "]) assert.ok(matchesProbabilityValue(s,"1/2","probability"),s);
  for(const s of ["1/0","-0.5","150%","NaN","0.(3)","1/2x","1/-2","0.49999999999999999999"])
    assert.equal(matchesProbabilityValue(s,"1/2","probability"),false,s);
  assert.ok(matchesProbabilityValue("0%","0","probability"));
  assert.ok(matchesProbabilityValue("100%","1","probability"));
  assert.ok(matchesProbabilityValue("4.0","4","count"));
  assert.equal(matchesProbabilityValue("400%","4","count"),false);
  assert.equal(matchesProbabilityValue("1.5","3/2","count"),false);
  assert.ok(matchesProbabilityValue("1.5","3/2","number"));
});

test("empty selections need confirmation; duplicate, wrong and incomplete outcome sets cannot pass",()=>{
  const row=added.find(q=>q.fields[0]?.igcse_format?.kind==="probability-diagram" && JSON.parse(String(q.fields[0].expected)).target.length===0)!;
  const field=row.fields[0];
  assert.ok(field.igcse_format?.kind==="probability-diagram");
  const {diagram}=field.igcse_format, key=String(field.expected), entry=JSON.parse(key);
  const correct={slots:entry.slots,selected:[],answer:entry.answer,confirmed:true};
  const check=(change:object)=>gradeProbabilityDiagram(diagram,key,JSON.stringify({...correct,...change}));
  assert.equal(check({}).correct,true);
  assert.equal(check({confirmed:false}).complete,false);
  assert.equal(check({selected:["0:0"]}).correct,false);
  assert.equal(check({selected:["0:0","0:0"]}).complete,false);
  assert.equal(check({selected:["9:9"]}).complete,false);
});

test("zero-count Venn regions still belong to a selected event and diagram marks stay separate from method marks",()=>{
  const row=added.find(q=>q.fields[0]?.igcse_format?.kind==="probability-diagram" && /even a region/.test(q.fields[0].igcse_format.diagram.selectionLabel))!;
  const f=row.fields[0];
  assert.ok(f.igcse_format?.kind==="probability-diagram");
  const {diagram}=f.igcse_format;
  const key=JSON.parse(String(f.expected));
  const zero=key.target.find((id:string)=>key.slots[id]==="0");
  assert.ok(zero);
  const answer={slots:key.slots,selected:key.target,answer:key.answer,confirmed:true};
  const check=(change:object)=>gradeProbabilityDiagram(diagram,String(f.expected),JSON.stringify({...answer,...change}));
  assert.ok(check({}).correct);
  assert.equal(check({selected:key.target.filter((id:string)=>id!==zero)}).correct,false);
  assert.equal(check({slots:{}}).complete,false);
  const parts=packageTask(edition,row).parts;
  const score=(index:number,value:string)=>{
    const part=parts[index];
    return automaticPoints({...part,numericAnswer:null,options:[],acceptedAnswers:part.acceptedAnswers.map(value=>({value}))},{value},row.id);
  };
  assert.equal(score(0,JSON.stringify(answer)),parts[0].maxPoints);
  assert.equal(score(1,"Identify favourable regions and divide by the population."),null);
});

test("replacement, reversed conditional groups and empty denominators are calculated exactly",()=>{
  const dependent=twoDrawModel(3,5,false), independent=twoDrawModel(3,5,true);
  assert.deepEqual(dependent.second,["2/7","5/7","3/7","4/7"]);
  assert.deepEqual(independent.second,["3/8","5/8","3/8","5/8"]);
  assert.equal(dependent.weights.reduce((a,b)=>a+b),dependent.total);
  assert.equal(probabilityFraction(dependent.weights[0],dependent.weights[0]+dependent.weights[2]),"2/7");
  assert.equal(probabilityFraction(dependent.weights[1],dependent.weights[0]+dependent.weights[1]),"5/7");
  assert.equal(probabilityFraction(0,0),"Undefined (empty group)");
});

test("the Core and Extended entry points and staff materials follow the edition",()=>{
  const visible=new Map(edition.questions.map(q=>[q.id,q.id]));
  let core=0;
  for(const lesson of edition.lessons){
    const t=topic(lesson.key), layout=studyLayout(lesson.id,t.version)!;
    if(paperPracticePath(t,1)===t.path) core++;
    assert.equal(classroomLessonSlides(t.summary,layout,undefined,t.path).filter(s=>s.kind==="explorer" && s.block.kind==="igcseProbabilityLab").length,1);
    assert.doesNotMatch(JSON.stringify(squarePublicLesson(t,visible)),/M4U-0580-PKG37-\d{2}-[AB]\d{3}/);
  }
  assert.equal(core,5);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[14,50,23],[14,50,23]]);
  let count=0;
  function check(value:unknown){
    if(typeof value==="string"){
      for(const item of DomUtils.textContent(parseDocument(value)).matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)){
        assert.doesNotThrow(()=>katex.renderToString(item[1]??item[2],{throwOnError:true,strict:"error"}),item[0]);
        count++;
      }
    } else if(value && typeof value==="object") Object.values(value).forEach(check);
  }
  check([bank.questions,study,papers]);
  assert.ok(count>700,count.toString());
});
