import test from "node:test";
import assert from "node:assert/strict";
import {reciprocalDeck as deck} from "../src/lib/public-reciprocal-deck";
import {checkLesson} from "./public-lesson-checks";

test("Reciprocal tables, sketches, journeys and extended inverse squares share a 60-minute route",()=>{
  checkLesson(deck,[
    [-12,12],"There is no point at x = 0|The two branches must stay separate",[-2,-8,4],[0,0],[3,5],
    [-2.5,-7.5,-15],-6,"II|IV",[-10,-2],
    [0,4],2,[-3,2],[8,-3],"A crossing at (−4, 0)|A horizontal asymptote at y = −1|A right branch below y = −1",[-1.5,4.5,1.5],[3,18],
    [6,4,3],"The graph decreases|It contains (90, 2)|The time at 100 km/h is 1.8 h",45,
    [-6,2],[0.5,2,32],"Both branches are above the x-axis|The y-axis is a line of symmetry|There is no point with x = 0",[-2,2],
    [4,1],[-2,-2],[20,1.25],"The product x²y is constant|Doubling x quarters y",[1,6],
    6,90,[12,1.5]
  ],[1,6,10,17,20,24,29],[1,2,3,5,6,8,9,10,12,14,15,17,18,19,20,22,23,24,26,27,28,29,30,31],4);
});

import {branchIntervals,reciprocal,reciprocalLabs,travel} from "../src/lib/public-reciprocal-tools";

test("Two disjoint paths exclude zero and both sides satisfy their product rules",()=>{
  const [left,right]=branchIntervals();
  assert.ok(left[0]<left[1]&&left[1]<0&&right[0]>0&&right[0]<right[1]);
  for(const a of [-24,-1,0,1,24])for(const b of [-6,-1.5,0,4.5,6]){
    assert.equal(reciprocal(a,0,false,b),null);
    assert.equal(reciprocal(a,0,true),null);
    for(let x=0.25;x<=8;x+=0.25){
      const y=reciprocal(a,x,false,b)!,z=reciprocal(a,-x,true)!;
      assert.ok(Math.abs((y-b)*x-a)<1e-10);
      assert.ok(Math.abs(y+reciprocal(a,-x,false,b)!-2*b)<1e-10);
      assert.ok(Math.abs(z*x*x-a)<1e-10);
      assert.equal(z,reciprocal(a,x,true));
    }
  }
  assert.match(reciprocalLabs.hyTrace.result([0,2,4,1]),/hole at \(0, 4\)/);
  assert.match(reciprocalLabs.hyCompare.result([12,0,1,0]),/excluded/);
});

test("Fixed-distance journey scales inversely with speed",()=>{
  assert.deepEqual(travel([180,60,80]),{hours:3,alternative:2.25,gap:0.75});
  for(let speed=15;speed<=60;speed++){
    const p=travel([105,speed,2*speed]);
    assert.equal(p.hours,2*p.alternative);
  }
});
