import test from "node:test";
import assert from "node:assert/strict";
import {percentagesReviewDeck as deck} from "../src/lib/public-s7-percentages-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Connect exact fractions and percentages to the correct base",()=>{
  checkLesson(deck,[
    "36,0.36,16/25",[1.5,0.015,197],[62.5,240,144],"1,17/20,12",
    [175,75],[75,28],[15,20,25],[12.5,5,1245],
    [84,54,102],[10.4,12,7.5],[17.5,62.5,400],[48,80,37.5],
    [35,161,299],"3,3000,124/125",[63,126,74],[7.5,720,234],[432,432,0],
    "1/500,5,2495",[400,399,1],[90,36,40]
  ],[1,5,9,13,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],9);
});

test("The same survey counts singers, instrumentalists and their overlap once",()=>{
  const singers=90,players=60,both=24;
  const union=singers+players-both;
  assert.equal(deck.fullLesson[14].answer,[union/2,union,200-union].join(","));
  assert.equal(deck.fullLesson[16].answer,[320*135/100,320+320*35/100,0].join(","));
});
