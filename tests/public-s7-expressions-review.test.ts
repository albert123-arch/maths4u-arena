import test from "node:test";
import assert from "node:assert/strict";
import {expressionsReviewDeck as deck} from "../src/lib/public-s7-expressions-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {operationPath} from "../src/lib/public-s7-expression-words-tools";
import {equalTriangle} from "../src/lib/public-s7-equation-stories-tools";
import {firstBeyond} from "../src/lib/public-s7-open-intervals-tools";

test("Stage 7 · Chapter 2 review of all seven expression, equation and formula objectives",()=>{
  checkLesson(deck,[
    "4x+6","4(x+6)","70-3x","6x-5",
    [38,56],[-37,37],[10,16],
    "T = a + b","a+b",[9,6],
    "11x+7y","-5x-4y","7y","4x+6y",
    "8x+24","12x-21","-12x+8","3x-6",
    29,-8,5,[7,21],10,[29,5],
    "x > −2.5",[16,14,12],
    "14x+21",-3,[-5,-6,-7]
  ],[1,5,8,11,15,19,25,27],[1,2,3,5,6,7,8,9,10,11,12,14,15,16,18,19,21,22,23,24,25,26,27,28,29],14);
});

test("Distinguish the different kit and badge expressions, test both perimeter constraints",()=>{
  for(let x=0;x<=40;x++){
    const total=(route:number)=>Number(operationPath([x,4,6,route])[3]);
    assert.equal(total(1)-total(0),18);
  }
  for(const [i,base] of [6,10,14].entries()){
    const side=Number(deck.fullLesson[25].answer.split(",")[i]);
    const result=equalTriangle([base,side,38]);
    assert.ok(result.valid&&result.perimeter===38);
  }
  assert.deepEqual(firstBeyond([-4.5,0]),[-5,-6,-7]);
  assert.equal(new Set(deck.groups.map(s=>s.reading)).size,3);
});
