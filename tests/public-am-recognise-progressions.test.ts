import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amRecogniseProgressionsDeck as deck} from "../src/lib/public-am-recognise-progressions-deck";
import {amRecogniseProgressionsLabs,classifyProgression,progressionExperiment,ratioLabel,type AmRecogniseProgressionsModel} from "../src/lib/public-am-recognise-progressions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function route(a:number,step:number,add:boolean){
  const terms=[a];
  while(terms.length<5)terms.push((add?terms.at(-1)!+step:terms.at(-1)!*step)||0);
  return terms;
}

test("0606 12.3 · timing, notation, fractional ratios and answer-card combinations",()=>{
  checkAdditionalHour(deck,"series-sequence-models",21,[
    [5,3],[-5,-8,-13],"~-9,-5,-1,3~",[6,-8],"~u_2=a+d~|~u_4-u_2=2d~",[3,3,81],[0.5,0.75],[-2,-32],
    [-0.5,12],"The rule gives 9, 0, 0, 0 and continues with zeros.","~u_3=ar^2~|~u_5=u_2r^3~","AP only","Neither","Both",
    [27,1],"GP only",[7.5,17],[3,9,27],[-2,2],[-0.5,-8,-2],"~u_2=-8~|~u_4=-32~",[20,22.5],[0,4],[1.5,31.5],
    "Each new length is double the previous length.|Each new payment is 90% of the previous payment.",
    [18,24],[34,16],"GP only",[-7.5,-9.5],[-4,1]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"3","5")&&!good(2,"5","-8","-13")&&!good(4,"6","-14"));
  assert(good(7,"1/2","3/4")&&!good(7,"2","3/4")&&!good(8,"2","32")&&good(9,"−1/2","12"));
  assert(!good(12,"Both")&&!good(14,"AP only")&&!good(15,"26","1")&&!good(16,"AP only"));
  assert(good(17,"15/2","17")&&!good(17,"6","14")&&!good(18,"-3","9","-27"));
  assert(good(19,"2","-2")&&!good(19,"2")&&!good(19,"-2","-2")&&!good(20,"1/2","8","2"));
  assert(!good(22,"22.5","20")&&!good(24,"0.5","31.5")&&!good(27,"34","-16")&&!good(30,"0","2"));
  assert.equal(deck.groups.at(-1)?.start,28);
});

test("0606 12.3 · model terms by iteration and independent multiplier checks at every setting",()=>{
  const checked=new Set<string>();
  for(const [model,lab] of Object.entries(amRecogniseProgressionsLabs)){
    const scan=(values:number[])=>{
      if(values.length<lab.fields.length){
        const [,min,max,step]=lab.fields[values.length];
        for(let x=min;x<=max;x+=step)scan([...values,x]);
        return;
      }
      const d=progressionExperiment(model as AmRecogniseProgressionsModel,values);
      assert.equal(d.report,lab.result(values));
      assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
      if(!d.mode)return;
      for(const tex of d.reason)if(!checked.has(tex)){
        katex.renderToString(tex,{throwOnError:true,strict:"error"});checked.add(tex);
      }
      if(d.test){
        const [a,b,c,e]=d.terms;
        const ap=c===b+(b-a)&&e===c+(b-a);
        const gp=b*(b/a)===c&&c*(b/a)===e;
        assert.equal(d.classification.ap,ap);
        assert.equal(d.classification.gp,gp);
        assert.equal(d.classification.kind,ap?gp?"Both":"AP only":gp?"GP only":"Neither");
      }else{
        assert.deepEqual(d.arithmetic,route(d.a,d.d,true));
        assert.deepEqual(d.geometric,route(d.a,d.r,false));
        if(d.gap){
          assert.equal(d.terms[4],d.last);
          assert.equal(d.r<0,d.v===2);
          assert.equal(d.terms[2],d.usesAP?(d.a+d.last)/2:Math.sign(d.a)*Math.sqrt(d.a*d.last));
        }
        if(d.compare){
          assert.deepEqual(d.arithmetic.slice(0,2),d.geometric.slice(0,2));
          assert.equal(d.arithmetic[2]===d.geometric[2],d.r===1);
        }
      }
    };
    scan([]);
  }
});

test("0606 12.3 · negative and zero terms, exact quotients and altered final steps",()=>{
  assert.equal(ratioLabel(3,-6),"-1/2");
  assert.equal(ratioLabel(-6,-4),"3/2");
  assert.equal(ratioLabel(0,-5),"0");
  assert.equal(ratioLabel(2,0),"—");
  assert.equal(classifyProgression([0,0,0,0]).kind,"Both");
  assert.equal(classifyProgression([0,0,0,1]).kind,"Neither");
  assert.equal(classifyProgression([9,0,0,0]).kind,"GP only");
  assert.equal(classifyProgression([0,0,1,2]).kind,"Neither");
  assert.equal(classifyProgression([1,3,9,26]).kind,"Neither");
  assert.equal(classifyProgression([1,3,9,27]).kind,"GP only");
  for(const n of [12,13,14,16,28]){
    const q=deck.fullLesson[n-1];
    assert.equal(progressionExperiment("amProgressionTest",q.seed).classification.kind,q.answer);
  }
});

test("0606 12.3 · worked examples and independent study",()=>{
  assert.deepEqual(route(11,-5,true),[11,6,1,-4,-9]);
  assert.deepEqual(route(-16,-0.5,false),[-16,8,-4,2,-1]);
  assert.equal(classifyProgression([4,8,12,16]).kind,"AP only");
  assert.equal(route(1,15/4,true)[4],16);
  for(const r of [2,-2])assert.equal(route(1,r,false)[4],16);
  assert.deepEqual([route(8,4,true)[2],route(8,1.5,false)[2]],[16,18]);
  assert.equal(classifyProgression([12,9,6,4]).kind,"Neither");
  assert.equal(route(-3,-3,false)[4],-243);
  assert.deepEqual(route(13,-5,true),[13,8,3,-2,-7]);
  for(const r of [0.5,-0.5]){
    const terms=route(-16,r,false);assert.equal(terms[4],-1);assert.equal(terms[1]>0,r<0);
  }
});
