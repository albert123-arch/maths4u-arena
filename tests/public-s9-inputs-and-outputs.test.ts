import test from "node:test";
import assert from "node:assert/strict";
import {inputs9Deck as deck} from "../src/lib/public-s9-inputs-and-outputs-deck";
import {checkLesson} from "./public-lesson-checks";
import {functionMap9} from "../src/lib/public-s9-inputs-and-outputs-tools";

test("Stage 9 pairs graphs and mappings and recovers all real inputs",()=>{
  checkLesson(deck,[
    -7,4,[-3,1,5],[3,7],-3,"Yes, each input has exactly one output",
    19,[-4,4],0,0,[-5,5],[-3,3],4,
    "y = x² + 2",-2,[3,9],[-2,2],[-4,0],-0.5,
    -22,4,0,[-10,-3,-2],[3,25],1,-16,-64,-2,[-3,2],
    "One input has two distinct outputs",[-3,3],-2
  ],[1,7,14,20,30],[1,2,3,4,6,7,8,9,10,12,13,14,15,16,18,19,20,21,23,25,26,27,28,29,30,31,32],3);
});

test("real inverse branches reproduce the target in both operation orders",()=>{
  for(let p=1;p<=3;p++)for(let a=1;a<=5;a++)for(let h=-11;h<=11;h++)for(const order of [0,1]){
    const f=functionMap9([0,p,a,-3,h,order]);
    const y=order?h:h+3;
    assert.equal(f.inputs.length,p===2?(y<0?0:y===0?1:2):1);
    for(const x of f.inputs)assert.ok(Math.abs(f.forward(x)-h)<1e-8);
    assert.equal(f.sample.length,5);
    assert.equal(new Set(f.sample.map(r=>r.i)).size,5);
  }
  assert.deepEqual(functionMap9([0,2,2,1,25,1]).inputs,[-3,2]);
});
