import test from "node:test";
import assert from "node:assert/strict";
import {planCollectionDeck as deck} from "../src/lib/public-s8-data-collection-deck";
import {checkLesson} from "./public-lesson-checks";
import {observed,pilotGroups,planCollectionLabs,timingTrial} from "../src/lib/public-s8-data-collection-tools";

test("Stage 8 collection methods, survey pilots, recording and critique",()=>{
  checkLesson(deck,[
    [1,2,3],[3,1,2],[2,3,1],56,[31,29],[11,49],"One learner",[1,3,2],
    [2,1],"Compare monthly entry counts and ask visitors about equipment",[24,16],"From registers including people who never attend",[1,2],[1,3],[2,3],[3,1],[1,3],[3,2,1],
    "The word excellent",[2,3],"Ask about each facility separately","0–2, 3–5, 6–7",
    "Draw random ticket numbers within every screening",3,"Screening time group and whether a snack was bought",[30,50],"Visitors outside that page may have no chance to reply","Weekday ticket holders",
    [4,4],7,"On how many days last week did you use the library?",[2,4],"Record zero and missing separately","Define a visit and pilot the revised question again",[75,60],"Use the same anonymous method with both groups",[1,2],
    5,[5,7],"Sheet B only",
    "One sampled sentence",6,[6,0],100,[44,2],"The step matches the alternating pattern",2,"Randomly sample sentence positions across the full story",
    "Categorical",0,2
  ],[1,9,19,23,29,38,41,49],[1,3,5,7,9,10,11,12,15,19,21,22,23,25,26,28,29,30,32,35,37,38,39,40,41,43,45,46,48,49,50,51],12);
});

test("Pilot boxes, time limits and sampling boundaries expose coverage problems",()=>{
  for(let days=0;days<=7;days++){
    assert.equal(pilotGroups([4,days]).filter(Boolean).length,days===3?2:1);
    assert.equal(pilotGroups([5,days]).filter(Boolean).length,days===0?0:1);
    assert.equal(pilotGroups([6,days]).filter(Boolean).length,1);
  }
  assert.equal(timingTrial([60,0]).done,6);
  assert.equal(timingTrial([60,12]).done,8);
  assert.deepEqual(observed([0,1,1,12]).marked,[1,3,5,8,10]);
  assert.deepEqual(observed([1,2,3,12]).ids,[2,5,8,11]);
  assert.deepEqual(observed([1,2,2,12]).marked,[2,4,6,8,10,12]);
  assert.match(planCollectionLabs.s8SamplePlan.result([10,15,11,0]),/Too many/);
  assert.match(planCollectionLabs.s8SamplePlan.result([10,15,0,0]),/Empty sample/);
});
