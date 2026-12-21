import test from "node:test";
import assert from "node:assert/strict";
import {equationsReviewDeck as deck} from "../src/lib/public-equations-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {assess} from "../src/lib/public-number-tools";
import {activities,isActivity} from "../src/lib/public-activities";

test("6.R exact responses, mixed question types and the timed selection",()=>{
  checkLesson(deck,[
    "-3x-22",6,"9x-9","Change −11x to −16x",
    -4,13,"-21/2","There is no solution",
    "8x^2(3x+5)","9xy(2x-3y)","2(x+2)(3x-4)","7x(x-4)(x+4)",
    "y/7-3",8,"~\\frac{y-b}{3}~|~\\frac y3-\\frac b3~",
    "8/11","~100x-10x~","12/55",
    12,[8,69],18,"x^2+6x-27",
    "17/3","(y+4)^2/3","~y=3~ for all ~x\\ne6~",
    -2,"7x(5x-7)","(11-y)/2"
  ],[1,5,9,13,16,19,23,26],[1,2,4,5,7,8,9,10,12,13,15,16,18,19,20,22,23,24,25,26,27,28],18);
  assert.ok(!assessExpression(deck.fullLesson[8],["4x²(6x+10)"]).correct);
  assert.ok(assessExpression(deck.fullLesson[10],["2(3x-4)(x+2)"]).correct);
  assert.ok(!assess(deck.fullLesson[15],["72/99"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[23],["((y+4)/3)^2"]).correct);
  assert.ok(assessExpression(deck.fullLesson[27],["(y-11)/(-2)"]).correct);
});

test("6.R use the original equation to check the result",()=>{
  const show=(n:number)=>{
    const q=deck.fullLesson[n-1];
    assert.ok(isActivity(q.model));
    return activities[q.model].result(q.seed);
  };
  assert.match(show(7),/x = -21\/2/);
  assert.match(show(8),/No solution/);
  assert.match(show(18),/990x = 216 · x = 12\/55/);
  assert.match(show(23),/x = 17\/3/);
  assert.match(show(25),/All real x except 6/);
});
