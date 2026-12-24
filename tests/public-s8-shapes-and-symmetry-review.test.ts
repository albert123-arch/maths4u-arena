import test from "node:test";
import assert from "node:assert/strict";
import {shapeReview8Deck as deck} from "../src/lib/public-s8-shapes-and-symmetry-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {outlineLength} from "../src/lib/public-s8-the-circumference-of-a-circle-tools";

test("Stage 8 shapes review links properties, measurements and views to a display design",()=>{
  checkLesson(deck,[
    [15,24],[1,0],[1,0],[1,0],[3,6],
    [22,345.58],[18.85,15],[28.01,14.01],
    5,8,
    [8,24],[20,1],"None of V, F or E",4,
    [8,9],[180,40],22,"It stays the same",[1,1],
    7,"113.1",[8,3]
  ],[1,6,9,11,15,20],[1,2,4,5,6,7,8,9,10,11,12,14,15,16,18,19,20,21,22],12);
});

test("Splitting the arch leaves the exact arc length unchanged and the purchase is sufficient",()=>{
  const large=outlineLength([80,50,3]),small=outlineLength([80,50,5]);
  assert.equal(large.coefficient,small.coefficient);
  assert.equal(large.total,small.total+100);
  const metres=Number(deck.fullLesson[16].answer);
  assert.ok(100*(metres-1)<7*large.total&&100*metres>=7*large.total);
});
