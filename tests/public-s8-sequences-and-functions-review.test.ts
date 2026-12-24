import test from "node:test";
import assert from "node:assert/strict";
import {sequenceReview8Deck as deck} from "../src/lib/public-s8-sequences-and-functions-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 sequence and function review, from steps to constrained price models",()=>{
  checkLesson(deck,[
    [7,12],"1/2,0",[-0.4,2],[9,14],
    [5,7],[2,31],45,[22,46],
    "9/2,12",[9,-10],"16-5n","(3n-2)/4",
    [10,1],"-2,5/2","2(x+9)","(y+8)/5",
    [58,58],9,[11,15],"Yes, every quantity gives one total",[10,22],"The same total can occur at different positions",
    "5n+3","No, the candidate is between positions",28
  ],[1,5,9,13,17,23],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,25],10);
});

test("A tie needs the same order, while a shared cost may be at different positions",()=>{
  const orders=Array.from({length:31},(_,i)=>i+1);
  assert.deepEqual(orders.filter(n=>6*n+10===3*n+34),[8]);
  assert.equal(orders.find(n=>6*n+10>3*n+34),9);
  assert.equal(orders.findLast(n=>6*n+10<=80),11);
  assert.equal(orders.findLast(n=>3*n+34<=80),15);
  assert.equal(4*4+6,6*3+4);
  assert.equal(deck.fullLesson[20].answer,"10,22");
});
