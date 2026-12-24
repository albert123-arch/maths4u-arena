import test from "node:test";
import assert from "node:assert/strict";
import {integerCheckpointDeck as deck} from "../src/lib/public-s8-integers-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 mixed review of integers",()=>{
  checkLesson(deck,[
    270,[2,3,7],[2,5,7],[6,26],[48,3],
    [11,0,-11],[149,-189],[108,-216],[-19,-95],[-54,-216],[-72,-8],[72,-9],[20,21],[4,-5,-980],
    [-16,16],[21,-21],[-8,11],[-729,9],[70,10],[-3,-3],[-2,52],[25,49],
    [5,3125],[0,1],[1,10],[6,64],[2,9],[6,7],
    [18,3,4],18,"Cancel two threes and leave four"
  ],[1,6,15,23,29],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],14);
});

test("the timed review includes each task and both calculation types",()=>{
  assert.equal(deck.hour.length,deck.fullLesson.length);
  assert.equal(deck.fullLesson[0].format,"product");
  assert.equal(deck.fullLesson[1].format,"set");
  assert.equal(deck.fullLesson.at(-1)?.format,"pick");
});
