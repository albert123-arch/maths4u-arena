import test from "node:test";
import assert from "node:assert/strict";
import {decimalCheckpointDeck as deck} from "../src/lib/public-s8-decimals-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 four decimal skills and unit price comparison",()=>{
  checkLesson(deck,[
    [0.506,0.55,0.56],[-0.405,0.0325],[752,3],[2,0.1],
    [20,19.76],[0.782,7.82],[0.24,12.04],[-0.56,0.56],[0.35,3.5],[0.0108,1.08],
    [27.6,6.9],[4.05,24.3],[-6,6],[5,4.9],[7,1],"7.0625,7.06","1.2 × 0.7 = 0.84",
    [5,2.6],[0.325,32.175],[1,7.2],
    [5.1,5.2],[31.8,31.2],[0.1,12],[77.7,0.3],
    [95,0.5],16.56,"3.78"
  ],[1,5,11,18,21,25],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],12);
});

test("fixed fee and unit savings meet at twelve metres",()=>{
  for(let m=1;m<=24;++m){
    const a=510*m+120,b=520*m;
    assert.equal(Math.sign(a-b),Math.sign(12-m));
  }
  assert.equal(deck.fullLesson[22].answer,"0.1,12");
  assert.equal(deck.fullLesson[23].answer,"77.7,0.3");
});
