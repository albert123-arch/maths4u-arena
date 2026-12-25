import test from "node:test";
import assert from "node:assert/strict";
import {midpointSegment8Deck as deck} from "../src/lib/public-s8-the-midpoint-of-a-line-segment-deck";
import {checkLesson} from "./public-lesson-checks";
import {halfStep8,sides8,diagonals8} from "../src/lib/public-s8-the-midpoint-of-a-line-segment-tools";

test("Stage 8 midpoint methods and repeated steps",()=>{
  checkLesson(deck,[
    "y = 5",[7,5],[4,7],[5,3],[8,4],[6,7],[7,7],[5,5],
    "(2, 8) and (8, 2)","The move from the first point to the midpoint",[5,8],"(-4 + 10) ÷ 2",[0,0],"0.5 left",[4.5,4.5],2105,
    [-7,6],[5,-7],[-3,-1],[3.5,1],[1.5,-2.5],[-5.5,-4.5],[4.5,-2.5],[1,2.5],[2.25,-1.25],
    [1,1],[4,5],[-1,4],[3,4],[1.5,-2],[-2.5,-6],[-9,4.5],[1.5,-1.5],[3.5,0.5],[-2.75,2.25],
    [1,1.5],[0,1],[0,1],"Move 2 right",[4,3.5],[12,5],[6,-9],[-4,0],[-11,-10],[14,-9],
    [-3.5,-2.5],[6,8],[-3,1.5]
  ],[1,9,17,26,36,46],[1,2,4,7,9,11,14,16,17,19,21,24,25,26,28,29,31,34,36,38,40,41,43,45,46,47,48],4);
});

test("half steps can be reversed for every segment used in a coordinate calculation",()=>{
  for(const card of deck.fullLesson){
    if(card.model!=="s8HalfStep"&&card.model!=="s8RecoverEnd")continue;
    const {p,q,m}=halfStep8(card.seed,card.model==="s8RecoverEnd");
    assert.deepEqual(halfStep8([...p,...m],true).q,q);
    assert.deepEqual(halfStep8([...q,...p]).m,m);
    if(card.prompt.startsWith("Find the midpoint of"))assert.equal(card.answer,m.join(","));
    if(card.model==="s8RecoverEnd")assert.equal(card.answer,q.join(","));
  }
  assert.deepEqual(halfStep8([-2.5,6.5,4.5,-1.5]).m,[1,2.5]);
  assert.ok(diagonals8([-3,-2,6,1,2,6,0,0]).same);
  assert.ok(!diagonals8([-3,-2,6,1,2,6,1,0]).same);
  assert.ok(sides8([0,0,1,2,3,6]).flat);
});
