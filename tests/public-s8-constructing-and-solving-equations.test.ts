import test from "node:test";
import assert from "node:assert/strict";
import {formEquationsDeck as deck} from "../src/lib/public-s8-constructing-and-solving-equations-deck";
import {checkLesson} from "./public-lesson-checks";
import {lengthCheck,angleCheck} from "../src/lib/public-s8-constructing-and-solving-equations-tools";

test("Stage 8 equations with different representations",()=>{
  checkLesson(deck,[
    "5x + 6 = 31",[27,9],[13,9],[28,7],[23,23],[5,43],
    [11,14],[14,22],[11,15],[19,38],[18,42],[14,42],[7,20],[13,20],[14,7],[11,23],
    [4,19],[6,31],[7,30],[2.5,19],"x + 15 = 4x",[5,52],[18,36],[7,82],[16,17],[4.5,17.5],[5,108],[9,31],
    [21,7],[8,55],[15,20],[8,1],
    40,[27,63],[150,30],8,[52,256],[60,15],[40,88],
    [15,6],[-35,5],[7,114],[7,3],
    [27,10],[18,9],[14,10],[15,6],[8,6],[2,19],
    [8.5,52],[50,130],[20,10]
  ],[1,7,17,29,33,40,44,50],[1,2,4,6,7,9,11,13,15,16,17,19,21,22,24,26,28,29,31,32,33,35,36,38,39,40,42,43,44,46,47,49,50,51,52],10);
});

test("equal widths, half units and angle totals",()=>{
  assert.equal(lengthCheck([2,11,4,3,4]).equal,true);
  assert.equal(lengthCheck([3,4,1,13,4]).gap,-1);
  assert.equal(lengthCheck([3,4,1,13,4.5]).equal,true);
  assert.equal(angleCheck([40,1,18,1]).gap,-8);
  assert.equal(angleCheck([27,2,9,1]).remaining,63);
  for(let x=1;x<90;x++){
    const t=angleCheck([x,3,20,0]);
    assert.equal(t.gap===0,x===40);
    assert.equal(t.remaining+x,180);
  }
});
