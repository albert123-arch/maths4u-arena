import assert from "node:assert/strict";
import test from "node:test";
import {amVelocityCompositionDeck as deck} from "../src/lib/public-am-velocity-composition-deck";
import {driftTrial,encounter,afterTime} from "../src/lib/public-am-velocity-composition-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.4b · relative velocities, steering limits and common times",()=>{
  checkAdditionalHour(deck,"vectors-motion",21,[
    [1,5],"1 km/h east",5,"307","The boat stays over the same point.|There is no ground bearing.",
    [3,-1],3,[-4,6],"North",5,
    4,"307",[6,8],"It has no speed left to cross.",2,13,
    "30,3/2",-3,3,"Time unchanged and drift doubled",12,
    2,"Their tracks cross but they never meet.",[3,6],3,"No, the common time is negative.","3/2,3/2",
    [3,-3],30,"Only at the start"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(4,"307°")&&ok(17,"30","1.5")&&ok(27,"1.5","6/4"));
  for(const [n,...a] of [[1,5,1],[3,7],[4,53],[6,-3,1],[7,7],[8,-2,2],[10,7],[11,5],[12,0],[13,-6,8],[15,0],[16,17],
    [17,.5,1.5],[18,3],[19,.48],[21,.2],[22,4],[24,3,3],[25,10],[27,1.5],[28,7,-1],[29,.5]])assert(!ok(n,...a.map(String)));
});
test("Subtracting a current recovers the boat velocity and restores the exact target",()=>{
  for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
    const f=driftTrial("amGroundArrow",[x,y,a,b,0,2]),g=driftTrial("amUndoDrift",[x,y,a,b,1,2]);
    assert(f.kind==="add"&&g.kind==="add");
    assert.deepEqual(f.ground,[x+a,y+b]);assert.deepEqual(g.boat,[x-a,y-b]);assert.deepEqual(g.ground,[x,y]);
    assert.equal(f.report.endsWith("No bearing"),x+a===0&&y+b===0);
  }
});
test("Exact compensation, no northward progress and unattainable crossings are distinct",()=>{
  for(let v=1;v<=13;v++)for(let c=-12;c<=12;c++){
    const d=driftTrial("amStraightAcross",[v,c,1,2]);
    assert(d.kind==="aim");
    if(Math.abs(c)>v){assert.equal(d.ground,null);assert.equal(d.boat,null);continue;}
    assert(d.ground&&d.boat);
    assert.equal(d.ground[0],0);assert(Math.abs(Math.hypot(...d.boat)-v)<1e-9);
    assert.equal(d.ground[1]===0,Math.abs(c)===v);
  }
});
test("Drift is measured at first arrival independently of the clock step",()=>{
  for(let n=1;n<=8;n++)for(let x=-6;x<=6;x++)for(let w=1;w<=8;w++)for(let k=0;k<=12;k++){
    const d=driftTrial("amRiverClock",[n,x,w,k,2]);
    assert(d.kind==="bank");
    assert(Math.abs(d.landing[0]*n-w*x)<1e-8);assert.equal(d.landing[1],w);
    assert.equal(d.report.endsWith("At the bank"),n*k===4*w);
  }
});
test("Both positions are compared at one time, including a stationary target and zero elapsed time",()=>{
  for(const [i,t] of [2,null,3,null,null,1.5,0].entries()){
    const d=driftTrial("amCompareTracks",[i+1,0,2]);
    assert(d.kind==="tracks");
    const matches=Array.from({length:81},(_,n)=>n/10).filter(h=>
      afterTime(d.A,d.u,h).every((x,j)=>Math.abs(x-afterTime(d.B,d.w,h)[j])<1e-9));
    assert.deepEqual(matches,t===null?[]:[t]);
    assert.equal(d.report.includes("Meet at "+t+" h"),t!==null);
  }
  assert.equal(encounter([1,2],[3,0],[1,2],[3,0]),"Together throughout");
});
