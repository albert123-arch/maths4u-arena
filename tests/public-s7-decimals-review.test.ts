import test from "node:test";
import assert from "node:assert/strict";
import {decimalsReviewDeck as deck} from "../src/lib/public-s7-decimals-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {adjust} from "../src/lib/public-s7-decimal-sums-tools";
import {divideColumns} from "../src/lib/public-s7-decimal-division-tools";
import {equivalentPair} from "../src/lib/public-s7-decimal-strategies-tools";

test("Chapter 4 · mixed decimal calculations and justification",()=>{
  checkLesson(deck,[
    [0.59,0.6,0.605,0.62],
    [17.36,17.35],[7.36,7.37],
    9.395,5.742,-1.33,4.55,
    [15.12,1.512],0.888,12.24,9,[123,24.6,147.6],
    1.04,[6,7],0.66,[28.8,0.36],
    [3.5,4,14],[7.25,210.25],[6.3,9,0.7],
    -2.52,36.1,"1.5"
  ],[1,2,4,8,13,17,20],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],11);
});

test("Check a linked division and test opposite compensation directions",()=>{
  const card=(n:number)=>deck.fullLesson[n-1];
  assert.equal(adjust(card(2).seed).repair,-1);
  assert.equal(adjust(card(3).seed).repair,1);
  assert.deepEqual(divideColumns(card(15).seed).rows.map(r=>r.answer),[0,6,6]);
  assert.equal(equivalentPair(card(19).seed).answer,"7/10");
  assert.equal(assess(card(22),["1.45"]).correct,false);
  assert.equal(assess(card(22),["1.50"]).correct,false);
});
