import test from "node:test";
import assert from "node:assert/strict";
import {ratioReview8Deck as deck} from "../src/lib/public-s8-ratio-and-proportion-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareFirst8,scaleRule8,possible8} from "../src/lib/public-s8-ratio-and-direct-proportion-tools";
import {ratioPlan8} from "../src/lib/public-s8-sharing-in-a-ratio-tools";
import {assess} from "../src/lib/public-number-tools";

test("Stage 8 ratio and proportion review with design and allocation investigations",()=>{
  checkLesson(deck,[
    [9,13],[5,3,2],[2,5],[5,3],[110,154],[60,120,210],[45,72],
    "2/3,2/5",[270,720],[85,84],[289,288],
    [24,128],[60,36],"3/5",[45,3],[2,4],"Only the multiplication",
    "No, 52 is not a multiple of 8",[4,21],[8,12,16],[6,9,12],[30,40],
    [4,3],[28,35,42],[80,105]
  ],[1,8,12,18,23],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,21,22,23,24,25],9);
});

test("Cross-products, restrictions and dimensions agree across different models",()=>{
  assert.deepEqual(compareFirst8([17,7,12,5]),{left:289,right:288,den:408,order:"A larger"});
  assert.equal(possible8([6,10,52]).valid,false);
  assert.equal(possible8([6,10,52]).above,56);
  assert.deepEqual(ratioPlan8(27,[4,6,8]).shares,["6","9","12"]);
  const f=scaleRule8([5,3,12]);
  assert.deepEqual(ratioPlan8(192,[5,3,5,3]).shares,[f.first,f.second,f.first,f.second].map(String));
  assert.ok(assess(deck.fullLesson[7],["14/21","14/35"]).correct);
  assert.ok(!assess(deck.fullLesson[7],["2/5","2/3"]).correct);
});
