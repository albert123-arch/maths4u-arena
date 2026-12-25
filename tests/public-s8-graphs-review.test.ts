import test from "node:test";
import assert from "node:assert/strict";
import {graphReview8Deck as deck} from "../src/lib/public-s8-graphs-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {houseFrame} from "../src/lib/public-s8-graphs-review-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 graphs review and the physical domain of a frame",()=>{
  checkLesson(deck,[
    [12,47],"7x+12","2x+16",[20,26,34],"No, both vertical sides would disappear",[-2,11],"Yes, the equation gives the proposed height",
    [-5,9],"-5x+16",[4,1],[19,9],"The same duration and total cost",[3,31],"5x-15",
    [2,32],[16,16],[13,1],7,
    [8,4],[25,24],[8,5],"The walker moved 200 m towards the gate at an average speed of 40 m per minute",
    "-3x+7",[3,24],[5,8]
  ],[1,8,15,19,23],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,21,22,23,24,25],11);
});

test("Roof geometry and perimeter agree at every slider choice",()=>{
  for(let k=1;k<=3;k++)for(let x=1;x<=16;x++){
    const {base,side,rise,perimeter}=houseFrame([x,k]);
    assert.equal((base/2)**2+rise**2,side**2);
    assert.equal(perimeter,2*x+16*k);
    assert.ok(perimeter<=80);
    if(x>1)assert.equal(perimeter-houseFrame([x-1,k]).perimeter,2);
  }
  assert.ok(assessExpression(deck.fullLesson[2],["6+5+x+5+x"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[2],["6+2*(5+x)+1"]).correct);
});
