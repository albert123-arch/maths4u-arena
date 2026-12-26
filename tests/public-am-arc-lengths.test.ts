import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amArcLengthsDeck as deck} from "../src/lib/public-am-arc-lengths-deck";
import {amArcLengthsLabs,arcExperiment,arcPairs,type AmArcLengthsModel} from "../src/lib/public-am-arc-lengths-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return arcExperiment(q.model as AmArcLengthsModel,q.seed);
};

test("0606 9.1b · 60 minutes, arc coefficients, inverse measurements and exposed edges",()=>{
  checkAdditionalHour(deck,"circular-arcs-and-perimeters",21,[
    "1/4,6","~s/(2\\pi r)=\\theta/(2\\pi)~|~s=r\\theta~","15/2","7/6",[5,25],
    10.4,14.4,"It follows a major arc.|It travels 25.2 cm.",[14.4,1.2],35,[23.4,12.6],
    1.5,5,1.4,"4.5 rad, major",[12,18],[8.4,22.4],"The 24 cm arc|Two radii totalling 12 cm",7,3.6,[24,8],
    [6,9.6],48,"~8(5.8)+4~",1.35,4,7,"57/4",[14,21],[9,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.25","6")&&!ok(1,"6","0.25")&&ok(3,"7.5")&&!ok(3,"1350"));
  assert(ok(4,"14/12")&&!ok(4,"7/0")&&!ok(5,"25","5")&&!ok(7,"28.8")&&!ok(9,"14.4","4.8"));
  assert(!ok(11,"12.6","23.4")&&ok(12,"3/2")&&!ok(13,"28.8")&&!ok(14,"14"));
  assert(!ok(17,"8.4","15.4")&&!ok(19,"12.6")&&!ok(20,"5.6")&&!ok(21,"12","8"));
  assert(!ok(22,"9.6","6")&&!ok(23,"40")&&!ok(25,"1.3")&&ok(25,"27/20"));
  assert(!ok(26,"12.96")&&!ok(27,"3")&&!ok(28,"15/4")&&!ok(29,"21","14")&&!ok(30,"4","9"));
  assert.equal(deck.groups.at(-1)?.start,28);
  for(const n of [6,7,12,13,14,19,20,23])assert.equal(labAt(n).answer,deck.fullLesson[n-1].answer);
  assert.equal(labAt(17).perimeter,22.4);
  assert.equal(labAt(28).answer,"57π/4");
  assert.equal(labAt(29).given,49);
  assert.equal(labAt(29).answer,"14");
});

test("0606 9.1b · all turn fractions, tape lengths, unknowns, edge masks and curved bands",()=>{
  const tex=new Set<string>();
  for(const [key,lab] of Object.entries(amArcLengthsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=arcExperiment(key as AmArcLengthsModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report+d.header,/NaN|Infinity|undefined/);
      for(const t of d.reason)if(!tex.has(t)){
        katex.renderToString(t,{strict:"error",throwOnError:true});
        tex.add(t);
      }
      if(d.mode!==2)return;
      const arc=2*Math.PI*d.r*d.deg/360;
      close(arc,d.arc);
      close(d.perimeter-arc,2*d.r);
      assert(d.deg>0&&d.deg<=360);
      if(d.fraction){
        const [p,q="1"]=d.share.split("/");
        close(+p/+q,d.deg/360);
        const [k,m="1"]=d.answer.split("π/");
        close(Number(k.replace("π","")||1)/Number(m)*Math.PI,arc);
      }
      if(d.tape)close(Number(d.answer),arc);
      if(d.walk){
        assert.equal(d.correct,(d.mask&8)===0&&[1,2,4].every(x=>d.mask&x));
        close(Number(d.answer),arc+2*d.r);
      }
      if(d.missing){
        const r=d.findR?Number(d.answer):d.r;
        const a=d.findR?d.angle:Number(d.answer);
        close(r*a+(d.knownP?2*r:0),d.given);
      }
      if(d.band){
        const out=arc*d.outer/d.r;
        close(Number(d.answer),out+arc+2*(d.outer-d.r));
        close((out-arc)/d.angle,d.width);
      }
    }
    scan([]);
  }
});

test("0606 9.1b · recover the same sector from each card, including its perimeter",()=>{
  for(const [i,[r,t]] of arcPairs.entries()){
    const card=(swap:number,p:number)=>arcExperiment("amMissingArcData",[i+1,swap,p,2]);
    for(const p of [0,1]){
      assert.equal(card(0,p).answer,String(t/10));
      assert.equal(card(1,p).answer,String(r));
      assert.equal(card(0,p).given,card(1,p).given);
    }
    close(card(0,1).given-card(0,0).given,2*r);
  }
  assert.equal(arcExperiment("amRimFraction",[8,360,2]).answer,"16π");
  const band=(r:number,w:number,t:number)=>Number(arcExperiment("amCurvedBand",[r,w,t,2]).answer);
  assert(band(8,4,13)<35&&band(8,4,14)>35);
  assert.equal(band(7,4,15)-band(7,2,15),7);
  assert.equal(band(5,4,20),36);
});

test("0606 9.1b · worked examples and independent study",()=>{
  close(8*Math.PI/3+40*Math.PI/3,16*Math.PI);
  close(12*1.4-5*1.4,9.8);
  assert.equal(36/10,3.6);
  assert.equal(18/3.6,5);
  close(9*(2+1.6),32.4);
  assert.equal(4*2+7*2+6,28);
  close(6*5*Math.PI/4+3,15*Math.PI/2+3);
  close(10*7*Math.PI/6,35*Math.PI/3);
  assert.equal(54/4.5,12);
  assert.equal(54-2*12,30);
  close(13*1.6+2*(9-4),30.8);
  assert.equal((36-10)/13,2);
});
