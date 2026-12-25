import test from "node:test";
import assert from "node:assert/strict";
import {sectionThree9Deck as deck} from "../src/lib/public-s9-section-3-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {priceReview9} from "../src/lib/public-s9-section-3-review-tools";

test("review Stage 9 patterns, geometry, rates and economic graphs",()=>{
  checkLesson(deck,[
    20,[29,40],"n² + 4",13,"No",
    200,36,
    [78,360],
    [9,6,0],"-3/2",6,
    [-1,5],
    [5.6,5.7],
    "Same line",
    3.2,"058",
    20,
    [1,2],24000,10,27000,"An estimate",
    104,16,35
  ],[1,6,8,9,12,13,14,15,17,18,23],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],12);
});

test("different intermediate readings leave the endpoint change fixed",()=>{
  const original=priceReview9([0,4,216,252]);
  assert.equal(original.report,"Change 70 thousand · mean rate 17.5 thousand per year · 35%");
  assert.equal(priceReview9([0,4,160,312]).report,original.report);
  assert.match(priceReview9([1,2,216,252]).report,/-10%/);
  assert.match(priceReview9([2,2,216,252]).report,/later/);
});
