import test from "node:test";
import assert from "node:assert/strict";
import {shareRatios8Deck as deck} from "../src/lib/public-s8-sharing-in-a-ratio-deck";
import {checkLesson} from "./public-lesson-checks";
import {ratioPlan8,fairWeights8,sides8} from "../src/lib/public-s8-sharing-in-a-ratio-tools";

test("Stage 8 multi-part sharing, geometry and allocation rules",()=>{
  checkLesson(deck,[
    [9,8],[32,40],[28,98],[120,75],[600,360],[60,45],[16.5,38.5],
    36,12,[9,72],[65,182],[49,70],7,
    [32,48,64],[150,60,120],[80,240,400],[30,45,105],[34,51,34],[13.5,18,31.5],[10,15,20],[154,110],
    [150,200],[115,155],[1050,750],[24,54],"35",[72,80],
    [21,28,35],[21,35],"No, the two shorter lengths sum to the longest",[15,52.5],320,
    72,[96,105],[60,90,120],"6 to 3 to 1",[90,45,15],
    [45,75,90],[48,84],[18,45]
  ],[1,8,14,22,28,33,38],[1,2,4,5,6,7,8,10,11,12,13,14,16,18,20,21,22,23,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],4);
});

test("Weights can be scaled without changing any share",()=>{
  for(const n of [35,45,84,100,125]){
    const expected=ratioPlan8(n,[2,3,4]),also=ratioPlan8(n,[4,6,8]);
    assert.deepEqual(expected.shares,also.shares);
    assert.equal(expected.whole,n%9===0);
  }
  assert.equal(ratioPlan8(45,[4,6,8]).one,"5/2");
  assert.deepEqual(fairWeights8([150,4,7,9,2]),[6,3,1]);
  assert.deepEqual(fairWeights8([150,4,7,9,0]),[1,1,1]);
});
test("A full circuit counts opposite sides and rejects degenerate triangles",()=>{
  assert.deepEqual(sides8([112,3,5,0]).sides,[3,5,3,5]);
  assert.ok(sides8([84,3,4,5]).valid);
  assert.ok(!sides8([60,2,3,5]).valid);
  assert.ok(!sides8([60,10,2,1]).valid);
});
