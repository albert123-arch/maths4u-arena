import test from "node:test";
import assert from "node:assert/strict";
import {ratioDirect8Deck as deck} from "../src/lib/public-s8-ratio-and-direct-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {possible8,scaleRule8,compareFirst8} from "../src/lib/public-s8-ratio-and-direct-proportion-tools";

test("Stage 8 ratio fractions, scale factors and exact comparisons",()=>{
  checkLesson(deck,[
    "B","2/5,2/5",[100,135],[10,25],[3,2],
    "4/11,7/11","3/8,5/8","1/2,1/2",[7,5],[7,13],"3/5,3/8",17,"5/13",
    [20,35],[48,132],[15,36],[28,182],"y = 6x",[77,88],[5,13],[26,65],
    "5/13,8/13",[5,3],[8,36],[520,280],
    [36,35],[65,66],[36,36],[112,110],[133,128],[189,190],[80,84],[65,68],"2 to 3",[300,210],[90,96],
    [7,8],[84,119],[30,28]
  ],[1,6,14,22,26,37],[1,2,3,4,5,6,7,9,10,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27,29,31,32,34,35,36,37,38,39],5);
});

test("Reducing the weights selects exactly the admissible whole totals",()=>{
  for(let i=1;i<=300;i++){
    const r=possible8([8,12,i]);
    assert.equal(r.valid,Number.isInteger(i*2/5));
    assert.ok(r.below<=i&&r.above>=i&&r.above-r.below<=5);
  }
});
test("Scaling preserves both quotients, and cross-products retain close comparisons",()=>{
  for(const n of [.5,1,2.5,30]){
    const r=scaleRule8([8,14,n]);
    assert.equal(r.share,"4/11");
    assert.equal(r.rate,"7/4");
    assert.equal(r.first/r.total,4/11);
  }
  assert.equal(compareFirst8([3,8,9,24]).order,"equal");
  assert.deepEqual(compareFirst8([9,10,10,11]),{left:189,right:190,den:399,order:"B larger"});
});
