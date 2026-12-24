import test from "node:test";
import assert from "node:assert/strict";
import {contextFunctions8Deck as deck} from "../src/lib/public-s8-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {contextFunctions8Labs,completeUnits,readRate,drainRule,stepBorder,throughOne} from "../src/lib/public-s8-functions-tools";

test("Stage 8 functions from context, including the graph readiness sequence",()=>{
  checkLesson(deck,[
    [5,3],"8x+6","35-4x",[4,15],5,"Same place at the same time",[2,18],
    "7 minutes cost 31 credits",[30,46],[31,36],[5,16],"5x+16",
    [11,23],[5,8],[9,2],"4x+7",[23,41],[9,20],[4.5,38],"6x+11",[12,124],[7,10],[3,5],"14x+12",[108,45],[5,13],[15,0],"135-9x",
    [4,9],"8x+18",[5,7],"74 credits",10,"7x+6",[78,90],[9,117],[10,4],"9x+36",[42,43],[49,48],"2x-13",[6.5,45.5],
    [0,22],[40,55],[5,13],[16,70],"Yes, the length changes continuously",[10.5,0],
    42,"6x+12",[195,60],[6,14],[112.5,127.5],[16,-30],"240-15x",
    "y = 3x − 1","y = x + 1|y = 2x − 2|y = 7 − x",10,"y = 7 − x",[5,12],"Start with 10, add 6 for each item",8,"Compare outputs for a different input",
    "6x+21",[7,5],[1,16]
  ],[1,8,13,29,43,49,56,64],[1,2,4,6,7,8,10,11,12,13,16,18,20,22,24,26,28,29,30,32,34,35,37,38,40,42,43,45,47,48,49,50,52,54,55,56,57,59,61,63,64,65,66],8);
});

test("Completed items, half units and domain limits have physical meaning",()=>{
  assert.equal(readRate([6,11,1.5]).total,20);
  assert.match(contextFunctions8Labs.s8RateTrace.result([6,11,1.5,1,0]),/whole input/);
  for(let time=0;time<=160;time++){
    const {n,next,spare}=completeUnits([7,4,time]);
    assert.equal(n,Array.from({length:40},(_,i)=>11+i*4).filter(end=>end<=time).length);
    assert.ok(time<next&&spare>=0&&spare<4);
  }
  assert.deepEqual(drainRule([126,12,12]),{empty:10.5,raw:-18,actual:0});
  assert.equal(drainRule([126,12,10.5]).actual,0);
});
test("Equal perimeters, equivalent rules and different lines through a point",()=>{
  for(let i=1;i<=16;i++){
    const {perimeter,edges}=stepBorder([i,4,2]);
    assert.equal(edges.reduce((s,e)=>s+e,0),perimeter);
    assert.equal(perimeter,6*i+12);
  }
  assert.ok(assessExpression(deck.fullLesson[49],["2*(2*x+4)+2*(x+2)"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[49],["6*x+10"]).correct);
  const rates=Array.from({length:11},(_,i)=>i-5);
  assert.ok(rates.every(m=>throughOne([3,4,m,3]).at===4));
  assert.equal(new Set(rates.map(m=>throughOne([3,4,m,1]).at)).size,rates.length);
});
