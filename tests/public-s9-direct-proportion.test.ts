import test from "node:test";
import assert from "node:assert/strict";
import {directRate9Deck as deck} from "../src/lib/public-s9-direct-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {doubleLine9,packRate9} from "../src/lib/public-s9-direct-proportion-tools";

test("keep the rate constant and distinguish a fixed charge",()=>{
  checkLesson(deck,[
    135,35,"No",1650,28,3.5,44,
    575,30,132,37.5,595,42,30,
    3,7.2,228,27.5,60,30,
    40,"B",17
  ],[1,8,15,21],[1,2,3,4,5,7,8,9,10,11,13,14,15,16,17,18,19,20,21,22,23],2);
});

test("reverse exchange and compare pack prices without rounding first",()=>{
  assert.equal(doubleLine9([12,210,735,1,0]).amount,42);
  assert.equal(doubleLine9([3,8,0,0,6]).amount,6);
  assert.match(packRate9([10,80,12,96]).report,/Same unit cost/);
});
