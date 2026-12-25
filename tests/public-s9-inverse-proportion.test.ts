import test from "node:test";
import assert from "node:assert/strict";
import {fixedWork9Deck as deck} from "../src/lib/public-s9-inverse-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {deadline9,jobPlan9} from "../src/lib/public-s9-inverse-proportion-tools";

test("model a fixed product and justify the minimum whole team",()=>{
  checkLesson(deck,[
    7,120,"No",7.5,21,
    84,12,21,7.5,12,7,
    3,20,60,21,14,12,13,
    4.5,16,7
  ],[1,6,12,19],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],2);
});

test("check the exact boundary and sufficiency of the selected team",()=>{
  assert.equal(jobPlan9([12,5,8,1]).time,7.5);
  for(const strict of [0,1])for(let limit=1;limit<=30;limit++){
    const {duration,previous}=deadline9([8,6,240,600,limit,strict]);
    assert.ok(strict?duration<limit:duration<=limit);
    assert.ok(previous===null||(strict?previous>=limit:previous>limit));
  }
});
