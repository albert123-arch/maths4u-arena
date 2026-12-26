import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amRadiansDeck as deck} from "../src/lib/public-am-radians-deck";
import {amRadiansLabs,piMultiple,radianExperiment,toRadians,toDegrees,turnArc,turnCards,type AmRadiansModel} from "../src/lib/public-am-radians-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10);
const read=(s:string)=>{
  const [p,q="1"]=s.split("/");
  return Number(p)/Number(q);
};
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return radianExperiment(q.model as AmRadiansModel,q.seed);
};

test("0606 9.1a · 60 minutes, degree and radian units, exact coefficients, rounding and turn fractions",()=>{
  checkAdditionalHour(deck,"circular-angles-in-radians",21,[
    1,1.5,"Both angles are ~3/2~ rad.|Both lengths have doubled.","It is 6 rad, just short of one turn.",
    "The angle is 1 rad and the chord is shorter than 4 cm.","1/2","5/6","5/4","11/6,11/12",140,
    "The final directions coincide.|The second turn covers the whole circumference.","~3\\pi/4~ rad",72,
    "~7\\pi/4~ rad","7/36","~120^\\circ~|One third of a full turn",57,138,
    "The angle is reflex.|The nearest whole degree is 183.",275.02,"The 115 degree angle is larger.",
    "80,4/9","19/12","54,3/10","120,2/3","5/6",6,[2,115],195,"51,17/60"
  ]);
  const good=(i:number,...values:string[])=>assess(deck.fullLesson[i-1],values).correct;
  assert(!good(1,"5")&&good(2,"3/2")&&!good(2,"2/3")&&!good(3,"Both lengths have doubled."));
  assert(good(6,"0.5")&&good(7,"10/12")&&!good(7,"0.83")&&!good(8,"5/8")&&!good(9,"11/12","11/6"));
  assert(!good(10,"70")&&!good(12,"~5\\pi/4~ rad")&&!good(13,"36")&&good(15,"35/180")&&!good(15,"7/0"));
  assert(!good(17,"60")&&!good(18,"137")&&!good(20,"275")&&!good(21,"They are exactly equal."));
  assert(good(22,"80","80/180")&&!good(23,"5/12")&&good(24,"54","0.3")&&!good(25,"2/3","120"));
  assert(!good(26,"5/12")&&!good(27,"8")&&!good(28,"2","114")&&!good(29,"15")&&good(30,"51","51/180"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.equal(labAt(3).rad,1.5);
  assert.equal(labAt(10).answer,"140");
  assert.equal(labAt(12).cardIndex,3);
  assert.equal(labAt(15).answer,"7π/36");
  assert.equal(labAt(29).answer,"195");
  assert.equal(labAt(30).share.label,"17π/60");
});

test("0606 9.1a · all dial, matching, division and arc settings",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amRadiansLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=radianExperiment(key as AmRadiansModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report,/NaN|undefined|Infinity/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      close(d.deg/360,d.rad/(2*Math.PI));
      assert(d.rad>=0&&d.rad<=2*Math.PI);
      if(d.arc)close(read(d.answer)*d.u,d.v);
      if(d.turn||d.match)close(read(d.exact.coefficient)/2,d.deg/360);
      if(d.match)assert.equal(d.correct,d.v===d.cardIndex);
      if(d.estimate){
        assert(Math.abs(Number(d.answer)-d.deg)<=.5);
        assert.equal(d.correct,Math.abs(d.v-d.deg)<.5);
      }
      if(d.split){
        close(d.u+d.v*d.each,360);
        close(d.v*read(d.share.coefficient)+d.u/180,2);
      }
    }
    scan([]);
  }
});

test("0606 9.1a · every round has a unique matching card in either direction, including reflex angles",()=>{
  for(const [target,...cards] of turnCards){
    assert.equal(new Set(cards).size,4);
    assert.equal(new Set(cards.map(v=>piMultiple(v).label)).size,4);
    assert.equal(cards.filter(x=>x===target).length,1);
    for(const a of cards)katex.renderToString(piMultiple(a).tex,{strict:"error",throwOnError:true});
  }
  assert.equal(piMultiple(0).tex,"0");
  assert.equal(piMultiple(180).tex,"\\pi");
  assert.equal(piMultiple(360).tex,"2\\pi");
  assert.equal(piMultiple(225).label,"5π/4");
  assert.equal(turnArc(360,112).match(/a112 112/g)?.length,2);
  assert.match(turnArc(195,112),/0 1 0/);
  assert.match(turnArc(90,112),/0 0 0/);
  assert.equal(Math.round(toDegrees(2.4)),138);
  assert.equal(toDegrees(4.8).toFixed(2),"275.02");
  assert(toDegrees(2)<115&&toDegrees(2)>114.5);
});

test("0606 9.1a · six worked examples, sectors and independent study",()=>{
  assert.equal(10/4,2.5);
  close(toRadians(105),7*Math.PI/12);
  close(toDegrees(7*Math.PI/6),210);
  assert.equal(Math.round(toDegrees(1.5)),86);
  assert.equal((360-60)/4,75);
  close(toDegrees(5*Math.PI/4),225);
  assert.equal(Math.round(toDegrees(15/6)),143);
  close(toRadians(285),19*Math.PI/12);
  close(toDegrees(11*Math.PI/15),132);
  close((2*Math.PI-2*Math.PI/5)/8,Math.PI/5);
  close(toDegrees(Math.PI/5),36);
});
