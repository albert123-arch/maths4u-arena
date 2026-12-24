import test from "node:test";
import assert from "node:assert/strict";
import {efficientDecimalsDeck as deck} from "../src/lib/public-s8-making-decimal-calculations-easier-deck";
import {checkLesson} from "./public-lesson-checks";
import {stripProduct,compareOrder,shareTotal} from "../src/lib/public-s8-making-decimal-calculations-easier-tools";

test("Stage 8 mental decimal strategies",()=>{
  checkLesson(deck,[
    "73 − 0.73",[1.5,1.2],[0.36,35.64],[4.3,5],[1,3.7],[12,1.6],[0.8,0.94],[1,-1.3],[4.8,4.8],[0,6.3],[2,1.2],
    [17.4,16.82],[0.825,81.675],[0.92,0.874],[0.37,15.17],[14.16,14.64],"2.6 × 1.2 − 0.4 × 1.2",
    [0.084,83.916],[30,28.5],[0.124,123.876],[0.34,13.94],[0.72,17.28],[41.7164,41.8836],
    [10,67],[9,4.5],[1,13.6],[10,10],[9,90],"0.4a + 0.4b",
    [3.9,11.7],[1.6,4.8],[0.7,11.9],[2.52,6.72],"7.6 + 0.95",[2,5.4],[1,5.9],[1,7.6],[1.25,11],"10 × 4.6",
    [0.2,8],[0.38,19],[1.05,4],[46,34],"0.28 and 18/25",[7.2,5.8],
    [8,2.6],27.944,72
  ],[1,12,18,24,30,40,46],[1,2,3,5,6,8,10,11,12,13,15,16,17,18,20,21,22,23,24,25,27,28,29,30,31,33,34,35,37,39,40,41,43,44,45,46,47,48],6);
});

test("strip corrections, order of operations and balances",()=>{
  for(const x of [1,25,418,999])for(const n of [1,4,10,100])for(const adjust of [0,1,10,99]){
    const lo=stripProduct([x,n,adjust,0]),hi=stripProduct([x,n,adjust,1]);
    assert.ok(Math.abs(+lo.exact + +hi.exact-2*x*n/100)<1e-9);
    assert.ok(Math.abs(+lo.exact-x*(n-adjust/100)/100)<1e-9);
  }
  assert.equal(compareOrder([23,18,20,1]).without,"-1.3");
  assert.equal(shareTotal([58,47,80]).balance,"-4");
  assert.equal(shareTotal([39,61,72]).balance,"0");
});
