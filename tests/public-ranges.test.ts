import test from "node:test";
import assert from "node:assert/strict";
import {rangesDeck as deck} from "../src/lib/public-ranges-deck";
import {checkLesson} from "./public-lesson-checks";

import {comparisons,describe,rangesLabs as labs,samples,targetCount} from "../src/lib/public-ranges-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Use centre, spread and success rates in context",()=>{
  checkLesson(deck,[
    13,13,26,8,
    [14,14],[4,10],"A has the same median and a smaller range","Both means are 7|Both ranges are 10|More scores in B are at the two ends",
    [8,9,9,8],"B, with mean 9 and range 5","B has a lower median|A has a lower mean|A has a smaller range",
    10,"A has a higher mean but a lower median","4|5|6",
    "2/7","B at five minutes, A at nine","Sample both desks across comparable busy and quiet periods",
    17,1,"A, with a range 6 minutes smaller"
  ],[1,5,9,12,15,18],[1,2,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20],4);
  assert.ok(publicLessonsFor("statistics-averages-and-range").some(item=>item.id===deck.id));
  assert.equal(describe([-6,2,4,-3,7]).range,13);
  assert.equal(describe([5,5,5]).range,0);
  assert.deepEqual(describe(comparisons[3].a),describe(comparisons[3].b));
  assert.notDeepEqual(comparisons[3].a,comparisons[3].b);
});
test("A single delay can change the ranking, and the time target includes its endpoint",()=>{
  for(let x=0;x<=24;x++){
    const {a,b}=samples("rngMove",x),u=describe(a),v=describe(b);
    assert.equal(u.mean>v.mean,x>10);
    assert.equal(u.median,5);
    assert.equal(u.range===v.range,x>=4&&x<=6);
  }
  const {a,b}=samples("rngGoal",5);
  assert.equal(targetCount(a,5),1);
  assert.equal(targetCount(b,5),2);
  assert.match(labs.rngGoal.result([9]),/A 1 · B 3\/7/);
});
