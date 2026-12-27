import assert from "node:assert/strict";
import test from "node:test";
import {amTrigDerivativesDeck as deck} from "../src/lib/public-am-trig-derivatives-deck";
import {trigRateTrial,radians12,trigChains,waveRatesAt} from "../src/lib/public-am-trig-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.3c · exact angles, signs, excluded inputs and the rate of a changing angle",()=>{
  checkAdditionalHour(deck,"d2-trigonometric",21,[
    [0,1],0,"Positive to the left and negative to the right",-.5,"Switch from degrees to radians.",
    [0,-1],2,1,"A quarter turn left of zero|A quarter turn right of zero",-2,
    1,4,"There is no point of the curve there.",2,"4,4/3",
    1,-6,1,-3,"One quarter of π",8,-2,
    [-5,2],[-4,-3],0,6,"Zero|A half turn",6,[-1,2],4
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(4,"-1/2")&&ok(15,"4","8/6")&&ok(29,"-1","2"));
  assert(!ok(1,"1")&&!ok(4,"1/0")&&!ok(15,"4","1.33333")&&!ok(29,"2","-1"));
  for(const [n,...a] of [[1,1,0],[2,1],[4,.5],[6,0,1],[7,-2],[8,-1],[10,2],[11,0],[12,2],[14,-2],
    [15,-4,4],[16,.5],[17,6],[18,-1],[19,-1],[21,4],[22,2],[23,2,-5],[24,-4,3],[25,3],[26,-6],
    [28,2],[29,-1,-2],[30,-4]])assert(!ok(n,...a.map(String)));
});
test("Radian chords converge from either side and every tangent pole is a gap in both graphs",()=>{
  for(let k=-12;k<=12;k++){
    for(const direction of [0,1]){
      const d=trigRateTrial("amSineChord",[k,4,direction,2]);
      assert(Math.abs(d.estimate-Math.cos(radians12(k)))<=.00501);
      assert.equal(d.h,direction?-.01:.01);
    }
    const tan=trigRateTrial("amTangentGaps",[k,2]);
    const gap=Math.abs(k)===6;
    assert.equal(tan.y===null,gap);assert.equal(tan.m===null,gap);
    assert.deepEqual(tan.asymptotes,[-Math.PI/2,Math.PI/2]);
    if(!gap)assert(Math.abs(tan.m!-1-tan.y!**2)<1e-10);
  }
  assert.equal(waveRatesAt("sin",1,1,0,0).m,1);
  assert.equal(waveRatesAt("cos",1,1,0,Math.PI/2).m,-1);
});
test("Check phase, negative inner rates and mixed curves against independent central differences",()=>{
  const fn=[(x:number)=>Math.sin(2*x),(x:number)=>3*Math.cos(2*x),(x:number)=>Math.sin(x),
    (x:number)=>Math.cos(3*x),(x:number)=>Math.tan(2*x),(x:number)=>2*Math.sin(3*x),
    (x:number)=>-Math.cos(2*x),(x:number)=>Math.tan(Math.PI/4-x),(x:number)=>-2*Math.cos(3*x)];
  assert.equal(fn.length,trigChains.length);
  const close=(g:(x:number)=>number,x:number,m:number)=>Math.abs((g(x+1e-6)-g(x-1e-6))/2e-6-m)<1e-6;
  for(let k=-12;k<=12;k++){
    const x=radians12(k);
    for(const [i,f] of fn.entries()){
      const d=trigRateTrial("amWaveChain",[k,i+1,2]);
      const missing=i===4&&(k-3)%6===0||i===7&&(k+3)%12===0;
      assert.equal(d.y===null,missing);assert.equal(d.m===null,missing);
      if(missing)assert(d.asymptotes.some(p=>Math.abs(x-p)<1e-9));
      else {assert(Math.abs(d.y!-f(x))<1e-9);assert(close(f,x,d.m!));}
    }
    for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
      const mix=trigRateTrial("amMixedWaves",[k,a,b,2]);
      assert(close(t=>a*Math.sin(t)+b*Math.cos(t),x,mix.m!));
    }
  }
});
