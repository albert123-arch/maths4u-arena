import test from "node:test";
import assert from "node:assert/strict";
import {measurementReviewDeck as deck} from "../src/lib/public-understanding-measurement-review-deck";
import {checkLesson} from "./public-lesson-checks";

import {activities,isActivity} from "../src/lib/public-activities";
import {assess} from "../src/lib/public-number-tools";
test("Measurement review covers the five lessons and the independent exit",()=>{
  checkLesson(deck,[
    2725,3700,"72 g|72 000 mg",[15,225],
    120,15,[3,18],
    108,[22,5],2.5,
    [163.5,164.5],[1425,1474],"20 kg to the nearest 5 kg","0.0445|0.04549",
    [5,8],60,32.5,"The reading lies outside the calibrated segment",
    97.5,120,1.1,
    "5,77/13","1 < c < 3",
    28,[8.73,0.01],"31/5"
  ],[1,5,8,11,15,19,22,24],[1,2,4,5,7,8,10,11,12,14,15,16,18,19,20,21,22,23,24,25,26],11);
  assert.ok(!assess(deck.fullLesson[11],["1425","1475"]).correct);
  assert.ok(!assess(deck.fullLesson[21],["5","5.92"]).correct);
  assert.ok(assess(deck.fullLesson[25],["6.2"]).correct);
});
test("The reset positions reproduce the contexts for measurement decisions",()=>{
  const result=(n:number)=>{
    const q=deck.fullLesson[n-1];
    assert.ok(isActivity(q.model));
    return activities[q.model].result(q.seed);
  };
  assert.match(result(4),/15 full · 225 ml left/);
  assert.match(result(6),/120 cubes · 15000 mm³ = 15 cm³/);
  assert.match(result(8),/01:07 .*1 h 48 min/);
  assert.match(result(12),/First 1425 · last 1474/);
  assert.match(result(16),/37.5 miles ↔ 60 km/);
  assert.match(result(21),/S pays more · gap 1.10/);
  assert.match(result(22),/5 < A ÷ B < 77\/13/);
});
