import test from "node:test";
import assert from "node:assert/strict";
import {backRatio9Deck as deck} from "../src/lib/public-s9-working-backwards-with-ratios-deck";
import {checkLesson} from "./public-lesson-checks";
import {gapParts9,windowTest9} from "../src/lib/public-s9-working-backwards-with-ratios-tools";

test("reason from a known gap and check convexity",()=>{
  checkLesson(deck,[
    4,98,[112,176],5,"No",
    3,4,[20,32],8,"No",[36,48],144,9,
    [40,60,80],[52,91],37,[6,10,15],"B",42,"No",
    189,30,144
  ],[1,6,14,21],[1,2,3,4,5,6,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23],4);
});

test("distinguish an impossible gap and a straight interior angle",()=>{
  assert.equal(gapParts9([3,3,7,2]).one,null);
  assert.equal(gapParts9([6,10,15,1]).one,1.5);
  assert.deepEqual(windowTest9([5,1,2,2,3,4]).angles,[45,90,90,135,180]);
  assert.match(windowTest9([3,2,3,4,5,6]).report,/possible/);
});
