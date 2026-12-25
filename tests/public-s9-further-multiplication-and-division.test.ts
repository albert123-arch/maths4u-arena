import test from "node:test";
import assert from "node:assert/strict";
import {furtherDecimal9Deck as deck} from "../src/lib/public-s9-further-multiplication-and-division-deck";
import {checkLesson} from "./public-lesson-checks";
import {lattice9,compareOps9,layout9,tripCost9} from "../src/lib/public-s9-further-multiplication-and-division-tools";

test("Lattice carries, estimates, ordering, quotients and practical decisions",()=>{
  checkLesson(deck,[
    15.04,169.2,1.692,169.2,17,17.76,"0.28 × 0.26|2.8 × 0.026",
    23.4,2.3,"Multiply by 1.8|Divide by 0.3","B, C, A, D",
    42,40.88,8,7.626,0.048,0.04898,5,5.4,20,20.8,0.4,0.51,
    3.3,12,0.6,4.65,"63 × 0.048|0.63 × 4.8",3.024,"75.6 ÷ 9|756 ÷ 90",8.4,0.34,34,100,1,
    27,[30,4.86],44.63,25.5,0.63,0.39,
    2.546,6.6,[25,21]
  ],[1,8,12,24,36,42],[1,3,5,6,7,8,10,11,12,13,16,17,20,21,23,24,25,26,27,28,32,35,36,37,38,40,41,42,43,44],7);
});

test("All two-digit lattices reconstruct the product independently of decimal placement",()=>{
  for(let a=10;a<=99;a++)for(let b=10;b<=99;b++){
    const t=lattice9([a,b,1,2]);
    assert.equal(t.steps.reduce((s,x,i)=>s+x.digit*10**i,0),a*b);
    assert.equal(Number(t.answer),a*b/1000);
  }
  assert.deepEqual(compareOps9([72,180,30]).sort((a,b)=>a.number-b.number).map(x=>x.label),["B","C","A","D"]);
  assert.equal(layout9([84,54,9,15,0]).count,27);
  assert.equal(layout9([84,54,9,15,1]).unused,4.86);
  assert.equal(tripCost9([375,68,174,1]).rounded,"44.63");
  assert.equal(tripCost9([375,68,174,0]).rounded,"44.37");
  assert.equal(tripCost9([375,68,178,0]).rounded,"45.39");
});
