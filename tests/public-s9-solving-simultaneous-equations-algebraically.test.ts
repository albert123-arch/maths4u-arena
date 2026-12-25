import test from "node:test";
import assert from "node:assert/strict";
import {rowOps9Deck as deck} from "../src/lib/public-s9-solving-simultaneous-equations-algebraically-deck";
import {checkLesson} from "./public-lesson-checks";
import {reduceRows9} from "../src/lib/public-s9-solving-simultaneous-equations-algebraically-tools";

test("combine signed equations and verify both conditions",()=>{
  checkLesson(deck,[
    "A only","Add",[2,-1],[2,2],[1.5,1.75],-6,"5/3",
    [8,3],[-2,8],[-2,-3],[4,2],[0,-3],[3,2],[0.5,0.75],[6,-2],
    [1,3],[-2,3],[2,-2],[1,2],[-3,0],[2.75,-0.5],[-4,2],[1,1.5],
    "Subtract",[1,1],"No solution"
  ],[1,8,16,24],[1,2,3,4,5,6,7,8,10,12,14,15,16,18,21,22,23,24,25,26],2);
});

test("subtract each term including a negative total and handle dependence",()=>{
  assert.deepEqual(reduceRows9([-2,3,4,-2,-1,-8,1,1,1]).total,[0,4,12]);
  assert.match(reduceRows9([1,2,3,2,4,6,2,1,1]).report,/Identity/);
  assert.match(reduceRows9([1,2,3,2,4,5,2,1,1]).report,/Contradiction/);
});
