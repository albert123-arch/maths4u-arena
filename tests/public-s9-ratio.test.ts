import test from "node:test";
import assert from "node:assert/strict";
import {ratio9Deck as deck} from "../src/lib/public-s9-ratio-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareRates9} from "../src/lib/public-s9-ratio-tools";

test("compare totals and proportions before sharing",()=>{
  checkLesson(deck,[
    [3,2],"5/12",[5,7],62.5,"B",[24,32,40],[3,2],"Equal",62.5,
    [180,240],[90,120,150],37.5,60,40,12.5,16,14,
    24,36,12,"No",[24,30,36],18,
    "A",[42,56,28],"No"
  ],[1,10,18,24],[1,2,3,5,6,8,9,10,11,13,15,16,17,18,19,20,21,22,23,24,25,26],3);
});

test("counting successes alone can reverse a comparison",()=>{
  assert.equal(compareRates9([15,9,14,6]).report,"B higher · 62.5% and 70%");
  assert.equal(compareRates9([21,0,51,0]).gap,0);
  assert.equal(compareRates9([20,5,11,89]).gap,1725);
});
