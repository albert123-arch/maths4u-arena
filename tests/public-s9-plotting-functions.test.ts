import test from "node:test";
import assert from "node:assert/strict";
import {plotLine9Deck as deck} from "../src/lib/public-s9-plotting-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {plotTable9} from "../src/lib/public-s9-plotting-functions-tools";

test("Stage 9 checks plots and values on straight lines and translated quadratics",()=>{
  checkLesson(deck,[
    "(-2, 7)",[7,3,-1],"2x + y = 3",[7,4,1],"(2, 2)",[-1,-4,-5,-4,-1],"The vertical axis is a line of symmetry",
    7,[-7,-3,1],2.5,[6,2,-2],-1.5,[15,6,15],[-2,2],[-5,-9,-8],[-3,3],
    2,"B and C",[-4,-6],"D",4,"A",10,
    3,[0,-7],[-4,17]
  ],[1,8,17,24],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],2);
});

test("tables obey the total, opposite inputs and constant vertical translations",()=>{
  for(let x=-5;x<=5;x++){
    const {rules}=plotTable9([3,1,1,0,x]);
    assert.equal(rules[1](x)-rules[2](x),7);
    for(const f of rules)assert.equal(f(x),f(-x));
    const line=plotTable9([1,3,2,8,x]);
    assert.equal(3*x+2*line.rules[0](x),8);
  }
  assert.equal(plotTable9([1,3,2,8,1]).output(1,0),"5/2");
  assert.deepEqual(plotTable9([4,1,1,0,3]).rules.map(f=>f(3)),[8,1,1,-4]);
});
