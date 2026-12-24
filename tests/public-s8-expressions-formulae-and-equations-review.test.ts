import test from "node:test";
import assert from "node:assert/strict";
import {algebraCheckpointDeck as deck} from "../src/lib/public-s8-expressions-formulae-and-equations-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 chapter 2 review and argument checks",()=>{
  checkLesson(deck,[
    "(7x+9)/4",[21,26],"(d+11)/6",[48,13],
    "-12x+32","10x^3-35x","6x(4x+7)","5x^2(7x-4)",
    [7.5,63.5],"−3.5 ≤ x < 4",
    "3w/4+5",[66,272],"7w/2+10",[20,20],[4,11.75],
    [36,20],"2x^2-6x","6x^2(3x+5)","(y − 8) ÷ 5","2.25|2.75",
    [13,20],[21,69],[4.5,30],
    "3x+18","14x(2x^2-3x+1)",[3,6]
  ],[1,5,9,11,16,21,24],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],12);
});

test("a coincidental match cannot validate an expression",()=>{
  const questions=deck.fullLesson;
  for(const [i,wrong] of [[5,"-12x-32"],[6,"10x^2-35x"],[8,"5x(7x^2-4x)"],[17,"-2x^2-6x"],[18,"3x(6x^2+10x)"]] as const){
    assert.equal(assessExpression(questions[i-1],[wrong]).correct,false);
  }
  assert.equal(assessExpression(questions[2],["d/6+11/6"]).correct,true);
});
