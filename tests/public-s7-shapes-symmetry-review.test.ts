import test from "node:test";
import assert from "node:assert/strict";
import {shapesSymmetryReviewDeck as deck} from "../src/lib/public-s7-shapes-symmetry-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {blockViews} from "../src/lib/public-s7-three-dimensional-shapes-tools";

test("Review the symmetry, congruent panels and three views of an exhibit",()=>{
  checkLesson(deck,[
    [6,6,30,150],"Both have order 6|The first has six mirrors|The second has no mirror",
    [20,90,120],
    [7,7,21,8],
    [11,9,7,5,0],
    [9,9,0],[15,24],[3,9,5]
  ],[1,3,4,5,6],[1,2,3,4,5,6,7,8],7);
});

test("A hidden exhibit changes the count without changing the drawings",()=>{
  const original=deck.fullLesson[4].seed;
  const a=blockViews(original),b=blockViews(original.map((x,i)=>i===1?x+1:x));
  assert.deepEqual(a.areas,[9,7,5]);
  assert.equal(b.count,12);
  assert.deepEqual([a.front,a.side,a.top],[b.front,b.side,b.top]);
});
