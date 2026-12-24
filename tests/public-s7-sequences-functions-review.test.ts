import test from "node:test";
import assert from "node:assert/strict";
import {sequencesFunctionsReviewDeck as deck} from "../src/lib/public-s7-sequences-functions-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {addPair} from "../src/lib/public-s7-generating-sequences-one-tools";

test("Reason from terms, positions and reversible machines across a mixed review",()=>{
  checkLesson(deck,[
    [7,-8,6],[-9,30,3],[3,5,34],[15,-12,24],
    [16,34,94],[8,9,73],[8,15,10],[17,1,2],
    "18n","n-7",[47,19,28],[16,96,102],[20,8,12],[16,256,3],
    [18,6,-1],[8,19,24],
    [8,9],"n+12",[-14,9]
  ],[1,5,9,15,17],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],11);
});

test("Recovered digits verify both middle clues and the later target",()=>{
  const row=addPair([3,5]);
  assert.deepEqual(row.slice(3,6),[13,21,34]);
  assert.equal(row[9],deck.fullLesson[2].seed[2]);
});
