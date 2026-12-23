import test from "node:test";
import assert from "node:assert/strict";
import {placeRoundingReviewDeck as deck} from "../src/lib/public-s7-place-rounding-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {halfStep} from "../src/lib/public-s7-rounding-readings-tools";

test("Stage 7 · mixed review of powers of ten and decimal places",()=>{
  checkLesson(deck,[
    [3,1000],"100 × 1000|1000000 ÷ 10",10000,[1000,3000],
    [3007,7],0.054,[7.9,790],[0.603,0.0603,0.00603],
    0.064,100000,[615,615000],19,
    "12.3,12.35","9.00","4.65,4.74","2.714",
    "6.045,6.05",
    4,88000,"8.01"
  ],[1,5,9,13,17,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],9);
});

test("The time in milliseconds survives conversion but rounding adds five",()=>{
  const time=deck.fullLesson[16];
  const [exact,rounded]=time.answer.split(",").map(v=>Math.round(1000*Number(v)));
  assert.equal(exact,6045);
  assert.equal(rounded-exact,5);
  assert.equal(assess(time,["6.045","6.050"]).correct,false);
  assert.equal(assess(deck.fullLesson[12],["12.4","12.35"]).correct,false);
  for(const n of [14,17,20]){
    const q=deck.fullLesson[n-1];
    assert.equal(halfStep(q.seed).result,q.answer.split(",").at(-1));
  }
});
