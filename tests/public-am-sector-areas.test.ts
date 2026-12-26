import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amSectorAreasDeck as deck} from "../src/lib/public-am-sector-areas-deck";
import {amSectorAreasLabs,sectorExperiment,sectorDesign,sliceShape,sliceCounts,designData,type AmSectorAreasModel} from "../src/lib/public-am-sector-areas-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return sectorExperiment(q.model as AmSectorAreasModel,q.seed);
};

test("0606 9.1c · 60 minutes, exact sector areas, inverse problems and possible designs",()=>{
  checkAdditionalHour(deck,"circular-areas-of-sectors",21,[
    "1/4,16","~A/(\\pi r^2)=\\theta/(2\\pi)~|~2A=r^2\\theta~","15/2",126,"5/12,125/3",25.2,32.4,57.5,
    "The arc doubles.|The area quadruples.",2.4,67.2,1.5,6,[1.2,10.8],[12,240],
    "Impossible, since the angle would exceed a full turn.",[5,40],
    "The area stays 48 cm².|Each row of curved edges totals 8 cm.",[5,3],[7,30.8],[6,2],
    "~r^2-13r+40=0~",[6,8],[7,2],[10,0.6],"6,2/3",[42.25,0.75],"125/2",[8,3],[10,20]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(1,"0.25","16")&&!ok(1,"16","1/4")&&ok(3,"7.5")&&!ok(4,"18")&&ok(5,"10/24","250/6"));
  assert(!ok(6,"50.4")&&!ok(7,"3240")&&!ok(8,"11.5")&&!ok(10,"1.2")&&!ok(11,"28.8"));
  assert(ok(12,"3/2")&&!ok(13,"-6")&&!ok(13,"36")&&!ok(14,"10.8","1.2")&&!ok(15,"12","24"));
  assert(!ok(17,"10","80")&&!ok(19,"3","5")&&!ok(20,"7","16.8")&&!ok(21,"6","3"));
  assert(!ok(23,"8","6")&&!ok(24,"7","7")&&!ok(25,"3","20/3")&&ok(25,"10","3/5"));
  assert(ok(26,"6","4/6")&&!ok(26,"6","0.67")&&ok(27,"169/4","3/4")&&ok(28,"62.5"));
  assert(!ok(29,"8","1.5")&&!ok(30,"5","10")&&!ok(30,"20","10"));
  assert.equal(deck.groups.at(-1)?.start,28);
  for(const i of [6,7,8,12,13,23,29])assert.equal(labAt(i).answer,deck.fullLesson[i-1].answer);
  assert.equal(labAt(3).answer,"15π/2");
  assert.equal(labAt(28).answer,"125π/2");
  assert.equal(labAt(27).answer,"none");
});

test("0606 9.1c · every area, angle, radius, strip and trial in each view",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amSectorAreasLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=sectorExperiment(key as AmSectorAreasModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.header+d.report,/Infinity|NaN|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      const area=Math.PI*d.r**2*d.deg/360;
      close(area,d.area);
      close(2*d.area,d.r*d.length);
      if(d.exact){
        const [p,q="1"]=d.answer.replace("π","").split("/");
        close((Number(p||1)/Number(q))*Math.PI,area);
      }
      if(d.inverse){
        const r=Number(d.answer.split(",")[0]);
        if(d.v===0)close(r,2*area/d.r**2);
        else close(r,Math.sqrt(2*area/d.angle));
        if(d.v===2)close(Number(d.answer.split(",")[1]),d.length/r);
      }
      if(d.scale||d.slices)close(Number(d.answer),area);
      if(d.trial){
        close(d.trial.P,d.length+2*d.r);
        assert.equal(d.trial.possible,d.length>0&&d.length<2*Math.PI*d.r);
        assert.equal(d.trial.matches,d.trial.valid.includes(d.r));
      }else assert(d.deg>0&&d.deg<=360);
    }
    scan([]);
  }
});

test("0606 9.1c · intact wedges keep the area, dashed rectangles converge from below",()=>{
  for(let r=3;r<=12;r++)for(let s=3;s<=18;s++){
    let prior=0;
    for(const n of sliceCounts){
      const {a,b,long,short,sag,angle}=sliceShape(r,s,n);
      close(n*r*angle,s);
      close(b*b+a*a,r*r);
      close(b+sag,r);
      const triangles=long*short;
      const curved=n*(r*r*angle/2-a*b);
      assert(long<s/2&&short<r&&triangles>prior&&curved>0);
      close(triangles+curved,r*s/2);
      prior=triangles;
    }
    assert(prior/(r*s/2)>.998);
  }
});

test("0606 9.1c · two, one, repeated and impossible design roots with angular constraints",()=>{
  const expected=[[5,8],[6,8],[7],[10],[4,12],[4,9],[6,9],[5,10],[12],[8,10],[9,12],[]];
  for(const [i,[h,A]] of designData.entries()){
    const card=sectorDesign(i+1,6);
    assert.deepEqual(card.valid,expected[i]);
    const all:number[]=[];
    for(let r=1;r<=12;r+=0.5){
      const arc=2*(h-r);
      if(arc<2*Math.PI*r&&r*arc/2===A)all.push(r);
    }
    assert.deepEqual(all,card.valid);
    for(const [j,r] of card.valid.entries()){
      const [p,q="1"]=card.turns[j].split("/");
      close(r*Number(p)/Number(q)+2*r,2*h);
    }
  }
  assert.equal(sectorDesign(4,3).possible,false);
  assert.equal(sectorDesign(5,4).matches,true);
  assert.equal(sectorDesign(12,6.5).trial,42.25);
});

test("0606 9.1c · six worked examples and independent study",()=>{
  close(81*Math.PI/6,27*Math.PI/2);
  assert.equal(12*12*1.5/2,108);
  close(Math.sqrt(220/2.2),10);
  assert.equal(108/12,9);
  close(12/9,4/3);
  assert.deepEqual(sectorDesign(7,6).turns,["3","4/3"]);
  assert.equal(7*(34-14)/2,70);
  close(81*4*Math.PI/6,54*Math.PI);
  close(9*4*Math.PI/3,12*Math.PI);
  assert.equal(126/14,9);
  assert.deepEqual(sectorDesign(6,9).turns,["9/2","8/9"]);
});
