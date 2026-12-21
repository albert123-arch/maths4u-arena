import test from "node:test";
import assert from "node:assert/strict";
import {fractionsReviewDeck as deck} from "../src/lib/public-fractions-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {activities,isActivity} from "../src/lib/public-activities";

test("5.R mixed and exam-style work, nine readers and three independent exits",()=>{
  checkLesson(deck,[
    "7/12",[3,7],"36%|0.36","Panel B",45,
    "29/36","13/21","-3/10",12,
    17.5,22.5,[16,25],444,
    [4.08,-5],80300000,[7.25,-3],[7,8],"0.00245",
    250,"Too high","25 cm",25,
    "3/8",1020,"2/3","Cancel the denominator 7 against the second numerator 7",
    540,680,300,
    90,"1323.00","74.18","12.20",
    "29/48",18.75,[2.69,-8]
  ],[1,6,10,14,19,23,27,30,34],[1,3,5,6,8,9,10,12,13,14,16,18,19,21,23,25,26,27,29,30,32,33,34,35,36],27);
  assert.equal(new Set(deck.groups.map(g=>g.reading)).size,9);
  for(const q of deck.fullLesson.filter(c=>c.format==="simplest")){
    const multiple=q.answer.split("/").map(x=>2*Number(x)).join("/");
    assert.equal(assess(q,[multiple]).correct,false);
  }
  assert.equal(assess(deck.fullLesson[30],["1323"]).correct,false);
  assert.equal(assess(deck.fullLesson[31],["874.18"]).correct,false);
  assert.equal(assess(deck.fullLesson[32],["12.2"]).correct,false);
});

test("5.R model checks for fraction of a remainder, percentage base and interest",()=>{
  const show=(n:number)=>{
    const q=deck.fullLesson[n-1];
    assert.ok(isActivity(q.model));
    return activities[q.model].result(q.seed);
  };
  assert.match(show(12),/16 percentage points · relative change 25%/);
  assert.match(show(23),/next 1\/4 · left 3\/8/);
  assert.match(show(24),/whole 1020/);
  assert.match(show(32),/compound interest 74.18/);
  assert.match(show(33),/balance gap 12.20/);
  assert.match(show(36),/2.69 × 10⁻⁸/);
});
