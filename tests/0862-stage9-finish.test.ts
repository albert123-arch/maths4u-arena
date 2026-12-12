import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import test from "node:test";
import base from "../content/original/0862/stage-9-study.json";
import extra from "../content/original/0862/stage-9-thinking-study.json";
import {stage9View} from "../src/lib/stage9-visuals";
import {packageTopic,contentPackage} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution} from "../src/lib/authored-study";
import {validatePackageSvg} from "../src/lib/content-package-svg";
import {squarePublicQuestion} from "../src/lib/square-content";

const lessons={...base,...extra};
const ids=Object.keys(lessons);

const assets=new Set<string>();
function inspect(html:string){
  assert.doesNotMatch(html,/katex-error|undefined|Infinity|NaN|[А-Яа-я]/);
  for(const [tag] of html.matchAll(/<img [^>]+>/g)){
    assert.match(tag,/alt="[^"]+"/);
    const path=tag.match(/src="(\/assets\/study\/0862\/stage-9\/model-([0-9a-f]+)\.svg)"/);
    if(!path)continue;
    const data=readFileSync("public"+path[1]);
    assert.equal(createHash("sha256").update(data).digest("hex").slice(0,20),path[2]);
    validatePackageSvg(data,Number(tag.match(/width="(\d+)"/)![1]),Number(tag.match(/height="(\d+)"/)![1]));
    assert.doesNotMatch(data.toString(),/undefined|NaN|Infinity/);
    assets.add(path[2]);
  }
}
test("Every current Stage 9 question and example has a source model with its original marks and identity",()=>{
  let examples=0,questions=0,drawings=0,worked=0,diagrams=0;
  assert.equal(ids.length,33);
  for(const id of ids){
    const topic=packageTopic(id)!;
    const layout=studyLayout(id,topic.version)!;
    const view=stage9View(id)!;
    assert.equal(view.version,topic.version);
    const pack=contentPackage(topic.packageKey!,topic.version);
    for(const [i,e] of layout.examples.entries()){
      inspect(e.question);
      assert.match(e.question,/<img |<table/,id+" "+e.title);
      if(e.question.includes("<img "))worked++;
      if(view.solutions[i]){
        const last=e.steps.at(-1)!;
        inspect(last);
        const name=view.solutions[i]!.match(/model-[a-f0-9]+\.svg/)![0];
        assert.ok(last.includes(name));
        assert(!e.question.includes(name));
        diagrams++;
      }
      examples++;
    }
    for(const q of pack.questions.filter(q=>q.lesson===id.slice(14))){
      const dto=squarePublicQuestion(topic,q.id)!;
      questions++;
      assert.equal(dto.marks,q.marks);
      assert.equal(dto.uid,q.id);
      assert.doesNotMatch(JSON.stringify(dto),/"expected"|"solution_html"/);
      inspect(dto.prompt);
      assert.match(dto.prompt,/<img |<table/,q.id);
      if(dto.prompt.includes("<img "))drawings++;
    }
    const past=studyLayout(id,"1.0.0");
    assert(!past?.study.sections.some(s=>s.id==="s9-transfer"));
    assert(!past?.examples.some(e=>e.question.includes("/stage-9/model-")));
  }
  assert.deepEqual([examples,questions,drawings,worked,diagrams,assets.size],[247,1555,848,136,15,579]);
});
test("Practice changes how pupils use the data and retains the original answer request",()=>{
  let discussions=0;
  for(const id of ids){
    const topic=packageTopic(id)!;
    const view=stage9View(id)!;
    const bank=contentPackage(topic.packageKey!,topic.version);
    for(const [key,html] of Object.entries(view.practice)){
      const original=bank.questions.find(q=>q.id===key)!;
      assert.ok(original);
      if(html.includes("Discuss after answering."))discussions++;
      if(/-P(0[789]|1[012])-/.test(key)&&original.prompt_html.startsWith("<p>")){
        const last=original.prompt_html.split("</p>")[1];
        if(last?.startsWith("<p>"))assert.ok(html.includes(last.replace("Give the whole number just below its","Find the largest whole number less than its")),key);
      }
    }
  }
  assert.equal(discussions,222);
  const models=stage9View("lower-0862-s9-expressions")!;
  assert.match(models.practice["lower-0862-s9-expressions-P10-0"],/floor plan.*rectangle split into four parts/i);
  assert.match(models.practice["lower-0862-s9-expressions-P11-0"],/keeps the top power/);
  assert.match(stage9View("lower-0862-s9-equations-limits")!.practice["lower-0862-s9-equations-limits-P07-0"],/whole hour/);
  assert.match(stage9View("lower-0862-s9-rigid-moves")!.examples[9],/A = A″/);
});
const answers:Record<string,(string|number)[]>={
  password:[3+2],zero:["0.25","B"],grain:[-4,10],tiles:[Math.floor(Math.sqrt(72)),"A"],
  frame:["4+4x+x^2",7*7-25-4],missing:["5+x",7*8],cancel:["3+2x","B"],order:["9+6x+x^2",(3-9)/6],
  pump:["C",(90-27)/6],fabric:["B",Math.sqrt((110-12)/2)],crate:[Math.cbrt(216/8),2**3],
  round:["B",1500+50],rides:[Math.floor(19/3),19%3],share:[48/8-2,48/4],
  cafe:[4,3,4*3+2*3],parallel:[0,2*8],race:[12/(5-3),5*6],
  track:[3.14*6],pour:[12**2*5/6**2,"B"],join:[40,2*(5*3+4*3+5*4)*2-40],
  shortcut:["A",Math.hypot(12,16)-28/2],tank:["10/24",25*12/5],cups:[6,2400-375*6],
  brackets:[3.5*4,14-(1.5+8)],undo:[72/0.96,25],printers:[5+45/2],mix:["12/20","12/25"],
  runs:["A",75*12/15],robot:[2*360/90],return:[63+180,63+180+30],steps:[16,8+6,"B"],
  stairs:["-1+4x",76/4],twins:[3-4,3+4,0],intercept:["0.8",2+3*4],"parallel-line":["3+3x",8],
  pace:[30+15,12*60/45],"order-test":[-5+2,-(5+2),4],"centre-check":[6/2,5*9],
  survey:[50*160/400,"C"],clubs:[4+2,24-5-3-4],cooling:[7-4,"0.3"],headline:[49-46,46*2],
  paper:[5*36,36],meter:["44/5","13/10"],weight:[204/24,18-6],proof:[49%8,81%8,"C"],
};
test("Each lesson has a fresh transfer check with no public key, correct alternatives and wrong-entry feedback",()=>{
  const names=new Set<string>(), stems=new Set<string>();
  for(const id of ids){
    const {version}=packageTopic(id)!;
    const layout=studyLayout(id,version,false)!;
    const section=layout.study.sections.find(s=>s.id==="s9-transfer")!;
    assert.equal(section.id,"s9-transfer");
    assert.ok(section.blocks.length);
    for(const block of section.blocks){
      assert(block.kind==="check");
      const name=block.id.slice("s9-transfer-".length);
      assert.ok(!names.has(name));names.add(name);
      const stem=block.prompt.replace(/<[^>]+>/g,"").replace(/\d+/g,"#");
      assert.ok(!stems.has(stem));stems.add(stem);
      inspect(block.prompt);
      assert.doesNotMatch(JSON.stringify(block),/"expected"|"solution"/);
      const values=Object.fromEntries(block.fields.map((field,i)=>[field.key,String(answers[name][i])]));
      assert.equal(studyCheckSolution(id,block.id,version),undefined);
      assert.equal(gradeStudyCheck(id,block.id,values,"1.0.0"),undefined);
      const good=gradeStudyCheck(id,block.id,values,version)!;
      assert.equal(good.status,"correct",name);
      inspect(good.feedback);
      for(const f of block.fields){
        const wrong=f.options?Object.keys(f.options).find(key=>key!==values[f.key])!:"-987";
        assert.equal(gradeStudyCheck(id,block.id,{...values,[f.key]:wrong},version)?.status,"retry",name);
      }
    }
  }
  assert.equal(names.size,46);
  assert.equal(names.size,Object.keys(answers).length);
});
