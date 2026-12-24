import test from "node:test";
import assert from "node:assert/strict";
import {positionReviewDeck as deck} from "../src/lib/public-s7-position-and-transformation-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Check the six position objectives with original mixed tasks",()=>{
  checkLesson(deck,[
    [3,300,24,7],[800,600,1.4,4],
    [14,-6,3,3],[5,6,1,0],
    [3,-2,5,-1,1,1],[2,1,6,1,2,-1,4],[0,3,2,-4,4],
    [3,4,-4,3,-3,2],[1,-4,-2,3,-4,-1],[4,13,1,1,9,90],
    [12,300,6],"A translation preserves every side length|A reflection preserves corresponding angle sizes|A half turn gives a congruent image",[3,18,54,36]
  ],[1,3,5,8,11],[1,2,3,4,5,6,7,8,9,10,11,12,13],10);
});

test("Every position objective and every question is represented in the timed review",()=>{
  for(let i=1;i<=6;i++)assert.ok(deck.codes.includes("7Gp.0"+i));
  assert.equal(deck.hour.length,deck.fullLesson.length);
});
