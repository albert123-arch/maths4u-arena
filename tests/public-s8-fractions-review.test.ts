import test from "node:test";
import assert from "node:assert/strict";
import {fractionReview8Deck as deck} from "../src/lib/public-s8-fractions-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 fractions review tests remainders, order, regrouping, shortcuts and practical decisions",()=>{
  checkLesson(deck,[
    [7,2],[2,3],[2,1,3],
    [4,5,12],[15,1,2],"14,1/2",[14,21],
    "3/2,27","1,1/6",[22,19],"22/5,6",
    "Two thirds is smaller",[36,37,38],4,"Five eighths and one half",
    "35/4","17/2,1/4","13,1/8","5/16,1/16",
    "5/11","4/3","1/2"
  ],[1,4,8,12,16,20],[1,3,4,5,6,8,10,11,12,13,15,16,17,18,19,20,21,22],13);
});

test("Each ribbon plan accounts for the full length and the next full cut cannot fit",()=>{
  const a=deck.fullLesson.map(c=>c.answer);
  assert.equal(a[15],"35/4");
  assert.equal(a[16],"17/2,1/4");
  assert.equal((13*8+5)-(4*8+7),8*8+8/2+2);
  assert.equal(a[17],"13,1/8");
  assert.ok(13*3<=5*8&&14*3>5*8);
  assert.equal(a[18],"5/16,1/16");
  assert.equal(16*(3/8-1/16),5);
});
