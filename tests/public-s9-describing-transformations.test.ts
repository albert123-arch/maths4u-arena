import test from "node:test";
import assert from "node:assert/strict";
import {describeMoves9Deck as deck} from "../src/lib/public-s9-describing-transformations-deck";
import {checkLesson} from "./public-lesson-checks";
import {decode9} from "../src/lib/public-s9-describing-transformations-tools";

test("recover two pairs of transformations from three frames",()=>{
  checkLesson(deck,[
    "90° anticlockwise",[1,-1],"Reflection in x = 1",
    2,[1,2],[-4,3],
    "Final only",[4,-3],"Both moves preserve lengths and angles"
  ],[1,4,7],[1,2,3,4,5,6,7,8,9],2);
});

test("The final frame alone cannot certify the instructions",()=>{
  for(const result of [decode9("s9Decode",[1,-1,1,0,1]),decode9("s9Rebuild",[1,2,2,-4,3])]){
    assert.deepEqual(result.middle,result.record.middle);
    assert.deepEqual(result.end,result.record.end);
  }
  const alternate=decode9("s9Rebuild",[0,0,2,-5,1]);
  assert.notDeepEqual(alternate.middle,alternate.record.middle);
  assert.deepEqual(alternate.end,alternate.record.end);
  assert.notDeepEqual(alternate.fromRecord,alternate.record.end);
});
