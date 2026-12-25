import test from "node:test";
import assert from "node:assert/strict";
import {crossing9Deck as deck} from "../src/lib/public-s9-solving-simultaneous-equations-graphically-deck";
import {checkLesson} from "./public-lesson-checks";
import {crossLines9} from "../src/lib/public-s9-solving-simultaneous-equations-graphically-tools";

test("compare graphs and test both equations",()=>{
  checkLesson(deck,[
    "(4, 3)",1,0,[-3,-2],
    [3,5],11,[-2,2],"Neither",0,8,
    6,[1,-7],[-1,1],"The lines coincide",16,
    [2,-3],0,[3,13]
  ],[1,5,11,16],[1,2,3,4,5,6,7,8,9,10,11,13,14,15,16,17,18],1);
});

test("distinguish exact intersections, overlapping lines and degenerate rules",()=>{
  assert.deepEqual(crossLines9([2,0,3,0,4,-9]).point,[1.5,-2.25]);
  assert.match(crossLines9([2,3,4,-4,-6,-8]).report,/infinitely/);
  assert.match(crossLines9([0,0,1,2,3,4]).report,/Choose/);
});
