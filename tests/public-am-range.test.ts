import assert from "node:assert/strict";
import test from "node:test";
import {amRangeDeck as d} from "../src/lib/public-am-range-deck";
import {rangeData,sketchData,stopData} from "../src/lib/public-am-range-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 2.2 covers the hour and verifies every question and matching-card combination",()=>{
  const extrema=(xs:number[],f:(x:number)=>number)=>{
    const heights=xs.map(f);
    return [Math.min(...heights),Math.max(...heights)];
  };
  const same=[-1,0,1,2,3].map(x=>(x-1)**2);
  const dial=[0,1,2,3,4].map(n=>n*n-2*n+3);
  const stops=[-2,-1,0,1,2].map(x=>9-x*x);
  const matches="~y=9-(x-2)^2~|~y=(5-x)(x+1)~";
  for(const x of [-4,-1,0,2,4,5])assert.equal(9-(x-2)**2,(5-x)*(x+1));
  assert.equal(stops.includes(6),false);
  assert(Math.sqrt(3)<2);
  checkAdditionalHour(d,"quadratics-simultaneous-bounded-range",21,[
    2,6-2,[1-2,1+2],1,matches,
    "~y\\geq1~",-2*4+16-3,-6,"It has no x-intercept.|Its range is ~y\\leq-3~.",9-2,
    extrema([-2,-1,2],x=>x*x+2*x-1),extrema([-1,1],x=>2*x*x-12*x+19),extrema([0,2,5],x=>4+4*x-x*x),
    4-(-4),Math.max(...same.slice(2))-Math.max(...same.slice(0,3)),extrema([0,0.5,2],x=>2*x*x-2*x+1),
    "~[1,5]~","~1<y\\leq5~","~(-2,10]~",1,2,"The maximum is 3.|There is no minimum.",
    extrema([1,2,4],x=>4*x-x*x),[...new Set(dial)],"Only with real inputs before the restriction",Math.sqrt(6+3)-1,"~y\\geq6~",
    [(-3+1)/2,2*2,3*1],extrema([-3,-1,0],x=>2*x*x+4*x-3),"~(-2,6]~"
  ]);
  assert(assess(d.fullLesson[15],["1/2","5"]).correct);
  assert(!assess(d.fullLesson[15],["1/0","5"]).correct);
  assert(!assess(d.fullLesson[23],["2","3","6","6"]).correct);
  assert.equal(rangeData(d.fullLesson[16].seed).range,"[1, 5]");
  assert.equal(rangeData(d.fullLesson[17].seed).range,"(1, 5]");
  assert.equal(rangeData(d.fullLesson[18].seed).range,"(-2, 10]");
  assert.equal(rangeData(d.fullLesson[29].seed).range,"(-2, 6]");
});

test("0606 2.2 verifies intercepts against the expanded polynomial and distinguishes tangency",()=>{
  for(let h=-3;h<=3;h+=0.5)for(let k=-9;k<=9;k+=0.5)for(const a of [-3,-2,-1,1,2,3]){
    const {roots,f,intercepts}=sketchData([h,k,Math.abs(a),Number(a<0),1]);
    const b=-2*a*h,c=a*h*h+k,D=b*b-4*a*c;
    assert.equal(roots.length,D<0?0:D===0?1:2);
    assert.equal(f(0),c);
    for(const x of roots)assert(Math.abs(a*x*x+b*x+c)<1e-10&&Math.abs(x)<=6);
    if(!D)assert.match(intercepts,/Touches/);
    if(D>0)assert(Math.abs(roots[0]+roots[1]-2*h)<1e-10);
  }
});

test("0606 2.2 open endpoints remove a height only when no permitted preimage remains",()=>{
  for(const h of [-3,-1,0,1.5,3])for(const a of [-2,1,3]){
    for(let mid=-2.5;mid<=2.5;mid+=0.5)for(let r=0.5;r<=2.5;r+=0.5){
      const xs=Array.from({length:8*r+1},(_,i)=>mid-r+i/4);
      const ys=xs.map(x=>a*x*x-2*a*h*x+a*h*h+0.5);
      const low=Math.min(...ys),high=Math.max(...ys);
      for(const left of [0,1])for(const right of [0,1]){
        const t=rangeData([h,0.5,Math.abs(a),Number(a<0),mid,r,left,right]);
        const allowed=ys.slice(left,ys.length-right);
        assert.deepEqual([t.low,t.high,t.openLow,t.openHigh],[low,high,!allowed.includes(low),!allowed.includes(high)]);
      }
    }
  }
});

test("0606 2.2 distinguishes a discrete range from its containing interval",()=>{
  const dial=stopData(d.fullLesson[23].seed);
  assert.deepEqual(dial.outputs,[2,3,6,11]);
  assert.equal(dial.inputs.length,5);
  const sensor=d.fullLesson[24].seed;
  assert.match(stopData(sensor).report,/range \[5, 9\]/);
  assert.match(stopData([...sensor.slice(0,6),1]).report,/\{5, 8, 9\}/);
});
