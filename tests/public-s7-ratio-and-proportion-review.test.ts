import test from "node:test";
import assert from "node:assert/strict";
import {ratioReviewDeck as deck} from "../src/lib/public-s7-ratio-and-proportion-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Review ratio order, like units, comparison, two-part division and direct proportion",()=>{
  assert.equal(deck.hour.length,deck.fullLesson.length);
  checkLesson(deck,[
    [4,4,7],[7,5,5,12],[22,7,11],
    [180,12,5],[480,2,5],[75,5,7],[60,56,4],
    [12,60,72],[28,40,68],[216,120,96],[104,39,65,5],
    [13,91,325],[37.5,22.5,450,270],[67.5,945,12],[20,600,840],
    "3,7,4/7",[20,28,4],[19,12,57]
  ],[1,4,8,12,16],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],8);
});
