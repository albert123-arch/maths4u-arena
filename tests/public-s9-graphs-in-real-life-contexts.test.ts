import test from "node:test";
import assert from "node:assert/strict";
import {realGraphs9Deck as deck} from "../src/lib/public-s9-graphs-in-real-life-contexts-deck";
import {checkLesson} from "./public-lesson-checks";
import {contexts9,fanGraphs9,readings9} from "../src/lib/public-s9-graphs-in-real-life-contexts-tools";

test("compare labelled graph readings and test cooling hypotheses",()=>{
  checkLesson(deck,[
    6,"A",6,8,
    400,-300,200,[1500,1400],[4,1200],"No",
    7.5,"No net change in depth",50,60,[6,-4],6,48,100,15,
    50,2,"No",
    [30,26],-5,"Minute 12"
  ],[1,5,11,20,23],[1,2,3,4,5,6,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25],2);
});

test("fan changes affect the programme while reference predictions retain both endpoints",()=>{
  assert.match(fanGraphs9([0,3,450]).report,/Fan 0 rev.min · Steady 36 · Staged 36/);
  assert.match(fanGraphs9([36,3,540]).report,/Fan 540 rev.min · Steady 24 · Staged 24/);
  assert.match(fanGraphs9([14,3,450]).report,/Fan 250 /);
  assert.match(fanGraphs9([14,6,450]).report,/Fan 200 /);
  assert.equal(readings9(contexts9[1],4),"X 1200 · Y 1200");
});
