import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import test from "node:test";
import base from "../content/original/0862/stage-8-study.json";
import extra from "../content/original/0862/stage-8-thinking-study.json";
import finish from "../content/original/0862/stage8-finish.json";
import {packageTopic,contentPackage} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution} from "../src/lib/authored-study";
import {validatePackageSvg} from "../src/lib/content-package-svg";
import {squarePublicQuestion} from "../src/lib/square-content";

const lessons={...base,...extra};
const ids=Object.keys(lessons);
test("Parallel examples and practice ask for different strategies",()=>{
  const worked=finish.examples["lower-0862-s8-expressions"];
  for (const [i,pattern] of [/Sort the cards/,/receipt/,/classmate/,/factor lists/].entries()){
    assert.match(worked[2*i+1],pattern);
    assert.notEqual(worked[2*i].replace(/\d+/g,"#"),worked[2*i+1].replace(/\d+/g,"#"));
  }
  const prompts=Object.values(finish.practice);
  for(const method of [/Noah says/,/price card/,/Repair the expansion/,/Work back/,/Use row 2/,/half the perimeter/,/two multipliers/]){
    assert.ok(prompts.some(q=>method.test(q)),String(method));
  }
  const assets=JSON.stringify(finish).match(/transfer-[\da-f]{20}\.svg/g);
  assert.equal(new Set(assets).size,137);
});
function inspect(html:string){
  assert.doesNotMatch(html,/katex-error|undefined|Infinity|NaN|[А-Яа-я]/);
  for(const [tag] of html.matchAll(/<img [^>]+>/g)){
    assert.match(tag,/alt="[^"]+"/);
    const path=tag.match(/src="(\/assets\/study\/0862\/stage-8\/transfer-([0-9a-f]+)\.svg)"/);
    if(!path)continue;
    const data=readFileSync("public"+path[1]);
    assert.equal(createHash("sha256").update(data).digest("hex").slice(0,20),path[2]);
    validatePackageSvg(data,Number(tag.match(/width="(\d+)"/)![1]),Number(tag.match(/height="(\d+)"/)![1]));
    assert.doesNotMatch(data.toString(),/undefined|NaN|Infinity/);
  }
}

test("Stage 8 has accessible visual models or semantic tables in every worked example",()=>{
  let examples=0,questions=0,visual=0;
  assert.equal(ids.length,24);
  assert.equal(Object.values(finish.examples).flat().filter(Boolean).length,70);
  assert.equal(Object.keys(finish.practice).length,138);
  for(const id of ids){
    const topic=packageTopic(id)!;
    const layout=studyLayout(id,topic.version)!;
    const pack=contentPackage(topic.packageKey!,topic.version);
    for(const e of layout.examples){
      inspect(e.question);
      assert.match(e.question,/<img |<table/,id+" "+e.title);
      examples++;
    }
    for(const q of pack.questions.filter(q=>q.lesson===id.slice(14))){
      const dto=squarePublicQuestion(topic,q.id)!;
      questions++;
      assert.equal(dto.marks,q.marks);
      assert.equal(dto.uid,q.id);
      assert.doesNotMatch(JSON.stringify(dto),/"expected"|"solution_html"/);
      if(/<img |<table/.test(dto.prompt))visual++;
      if(Object.hasOwn(finish.practice,q.id)){
        inspect(dto.prompt);
        const previous=packageTopic(id,"1.0.0");
        if(previous?.version==="1.0.0")assert.doesNotMatch(squarePublicQuestion(previous,q.id)?.prompt??"",/stage-8\/transfer-/);
      }
    }
  }
  assert.deepEqual([examples,questions,visual],[188,1192,1144]);
});

// Independent calculations from the published data. Include equivalent expressions and fractions.
const answers:Record<string,(number|string)[]>={
  museum:["8+3x",1],pieces:["5x+3x^2",3*4+5*2],repair:["B","-15x+6x^2"],pack:["C"],box:["-3x+2x^2"],
  lockers:[(14-2)/3,"A",2+7*5-14-7*2],parcel:["B",33/2,16],reverse:[18/3,6-3],speed:["A","51/4"],boundary:["C",5],
  rivals:[4*3+3,3*3+5],gate:[4*8,6*6],price:[1500/60,1500/75],rule:["B",(33-1)/4],parity:["C"],
  badge:[360/3,"B"],cover:["B","188/100"],lean:[8*(5-3),5],garden:[7+9,5*16],
  slice:[3*4/2*4,3*4],lid:[9*2+2*(9*3+3*2),9*2*3],walk:["B",45+180],outside:["A",48+37],
  beyond:[2*7+5,2*6+2],compass:[2,0],undo:[-5-2,-6+3],mirror:[(12-6)/2,6-5],
  centre:[16/8,2+3*2],"reverse-turn":["B",1,1],
  timer:["B"],sign:[-(3**2),(-3)**2,(-2)**4],code:[24*2],tape:[8*3],ticket:[6/0.15,"B","6/5"],
  paint:[450*5/3-600,"6/5"],fair:["B","18/32"],seats:["B",Math.floor((80-7)/4)+1],
  fault:[1,7,"4+3x"],chasers:[10/(4-2),4*5,"B"],voices:["C"],sector:[360-270,60/4],
  trend:[10,15],reliable:["A",(18-8)-(15-11)]
};
test("Each lesson has a fresh transfer check with no public key, correct alternatives and wrong-entry feedback",()=>{
  const names=new Set<string>(), stems=new Set<string>();
  for(const id of ids){
    const {version}=packageTopic(id)!;
    const layout=studyLayout(id,version,false)!;
    const section=layout.study.sections.at(-1)!;
    assert.equal(section.id,"s8-transfer");
    assert.ok(section.blocks.length);
    for(const block of section.blocks){
      assert(block.kind==="check");
      const name=block.id.slice("s8-transfer-".length);
      assert.ok(!names.has(name));names.add(name);
      const stem=block.prompt.replace(/<[^>]+>/g,"").replace(/\d+/g,"#");
      assert.ok(!stems.has(stem));stems.add(stem);
      inspect(block.prompt);
      if(name==="pieces"||name==="boundary")assert.match(block.prompt,/<img /);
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
  assert.equal(names.size,43);
  assert.equal(names.size,Object.keys(answers).length);
});
