import test from "node:test";
import assert from "node:assert/strict";
import {scalesReviewDeck as deck} from "../src/lib/public-s8-place-value-and-rounding-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";

test("Stage 8 place value and rounding review",()=>{
  checkLesson(deck,[
    [3.07,307],[0.0076,76],[20.7,207],[640,0.05],[0.3804,38.04],
    [3.08,308],[0.526,5.26],[0.1,0.01],[10,0.89],
    "4.1,4.09","0.00373,0.004","0.805,0.805","10.0,9.995","0.030,0.03","150,146.98",
    [18,19.875],"19.9,19.88",[10,10.08],"The estimate is 0.21 square cm too high","1.2,1.3",
    "Dividing by 0.01 and then multiplying by 0.01 restores the input","3.268|0.03268","0.415|0.423",
    [6.72,0.672],"0.090,0.09",[300,300]
  ],[1,6,10,16,21,24],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],8);
});

test("matching numerical values still require the stated accuracy",()=>{
  for(const [n,bad] of [[13,["10","9.995"]],[14,["0.03","0.03"]],[25,["0.090","0.090"]]] as const){
    assert.equal(assess(deck.fullLesson[n-1],[...bad]).correct,false);
  }
  assert.equal(assess(deck.fullLesson[22],["0.415","0.425"]).correct,false);
});
