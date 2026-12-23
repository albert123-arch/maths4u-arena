import test from "node:test";
import assert from "node:assert/strict";
import {anglesReviewDeck as deck} from "../src/lib/public-s7-angles-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {pairAngles} from "../src/lib/public-angles-tools";
import {fourSides,toolDistance} from "../src/lib/public-s7-drawing-quadrilaterals-tools";

test("Stage 7 angle and construction review with drawing and reasoning time",()=>{
  checkLesson(deck,[
    [116,142],[55,110,55],
    "AD is parallel to BC|A and B are right angles|BD is longer than AC",[80,69,11],
    [126,104,6],"The angle inside the top triangle is 50°|The angle opposite it is 50°|Both adjacent angles are 130°",
    [65,53,127],
    [220,80],[107,3],[45,36,9]
  ],[1,3,5,7,8],[1,2,3,4,5,6,7,8,9,10],7);
});

test("Check measurements against the specified geometry",()=>{
  const q=deck.fullLesson;
  assert.deepEqual(pairAngles(q[8].seed),[73,104]);
  const {ac,bd}=fourSides(q[2].seed);
  assert.deepEqual([bd,ac],[80,69]);
  assert.equal(toolDistance(q[9].seed).reading,45);
});
