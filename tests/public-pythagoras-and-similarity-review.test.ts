import test from "node:test";
import assert from "node:assert/strict";
import {shapesReviewDeck as deck} from "../src/lib/public-pythagoras-and-similarity-review-deck";
import {checkLesson} from "./public-lesson-checks";

import {diagonalSquares,spaceLabs} from "../src/lib/public-space-tools";
test("Mixed geometric reasoning, 3D lengths and original exam-style applications",()=>{
  checkLesson(deck,[
    12,"20² + 21² = 29²",40,120,
    "Corresponding angles|Lengths of matching edges|Area","Neither similar nor congruent",9,
    12.5,12,16.5,12,
    75,27.1,768,441,
    [5,13],17,24,
    20,[36,540],96,
    37,56,"4, 16, 64"
  ],[1,5,8,12,16,19,22],[1,2,4,5,7,8,10,11,12,14,15,16,17,18,19,20,21,22,23,24],17);
  assert.deepEqual(diagonalSquares(6,8,24),{base:100,total:676});
  for(const [w,d,h] of [[2,3,6],[8,9,12],[24,1,19],[13,22,21]]){
    const {base,total}=diagonalSquares(w,d,h);
    assert.ok(Math.abs(Math.sqrt(base)-Math.hypot(w,d))<1e-10);
    assert.ok(Math.abs(Math.sqrt(total)-Math.hypot(w,d,h))<1e-10);
    assert.equal(spaceLabs.spaceDiagonal.result([w,d,h,45,1]),spaceLabs.spaceDiagonal.result([w,d,h,276,2]));
  }
});
