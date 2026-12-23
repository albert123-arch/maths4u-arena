import test from "node:test";
import assert from "node:assert/strict";
import {vectorsReviewDeck as deck} from "../src/lib/public-vectors-and-transformations-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Review signed transformations and justify collinearity from the same starting point",()=>{
  checkLesson(deck,[
    -1,[1,-11],90,[-5,2],[3,-6],0.25,
    [-10,5],20,[5,5],
    2,[4,1],[10,-4],[-2,4],[5,-2],[-7,4],
    [5,8],9.85,[2,4],"90° anticlockwise about (0, 0)",
    [5,12],[-2,5],[-2,-5,0,-1],[2,-3],[6,-8],[1,1],[0,-1,2],
    [1,10],[-13,0],[-8,-4],[-3,6],[-4,7],[3,-1],
    [0,7],[-3,5],[2.5,15],75,
    [-1,4],[-10,-6],11.66,
    2,2.5,1,[-6,-4],"y = x + 2","AA′",[-1,3],[3,5],"~\\overrightarrow{MN}=\\frac12\\overrightarrow{AB}~",
    17,-1.5,[-4,3],[9,4],[3,4,90],
    [4,-2],2.5,"Q lies between P and R",
    4,[-2,-2],10
  ],[1,7,10,16,20,27,33,37,40,49,54,57],[1,3,6,7,9,10,13,15,16,18,19,20,22,25,27,29,31,33,36,37,39,42,44,46,49,51,53,54,55,56,57,58,59],14);
});

test("The common origin proof keeps the correct point order",()=>{
  const step=deck.fullLesson[53].answer.split(",").map(Number);
  const k=Number(deck.fullLesson[54].answer);
  assert.deepEqual(step.map((x,i)=>[-3,4][i]+k*x),[7,-1]);
  assert.ok(k>1);
  assert.equal(deck.fullLesson[55].answer,"Q lies between P and R");
});
