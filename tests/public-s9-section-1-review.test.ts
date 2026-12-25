import test from "node:test";
import assert from "node:assert/strict";
import {sectionOne9Deck as deck} from "../src/lib/public-s9-section-1-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Section 1 review connects eleven readers to models and independently checked problems",()=>{
  checkLesson(deck,[
    -6,100,
    1152,
    [9,6],
    6,
    31,108,
    14,
    [2,3],"Strong negative","Lower scores tend to occur farther away in this sample",
    17,
    2160,1140,
    36,"Perimeter|Diagonal",
    "3/4","1/2,1/4",0.14,
    8,72,4
  ],[1,3,4,5,6,8,9,12,13,15,17,20],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],10);
});

test("Every review topic links back to at least one of the complete reader groups",()=>{
  assert.ok("stage" in deck);
  assert.deepEqual(new Set(deck.groups.map(g=>g.reading)),new Set([deck.topic,...deck.related]));
  assert.equal(deck.codes.split(" · ").length,12);
});
