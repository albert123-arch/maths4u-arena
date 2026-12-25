import test from "node:test";
import assert from "node:assert/strict";
import {inspect9Deck as deck} from "../src/lib/public-s9-expanding-by-inspection-deck";
import {checkLesson} from "./public-lesson-checks";
import {tryFactors9,balance9} from "../src/lib/public-s9-expanding-by-inspection-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("reverse signed products and prove special identities",()=>{
  checkLesson(deck,[
    "−6x and 4x",-5,"x^2-5x-36","x^2-12x+36","x^2-36","x^2+13x+22","x^2-13x+40","x^2+8x-48","2x^2-11x-6","6x^2+17x-14","16x^2-24x+9","25x^2-16","The middle coefficient is negated and the constant is unchanged",
    [3,9],[-4,-9],[-5,8],[-8,2],[-7,7],6,"No, neither possible positive pair sums to 5","x+5","x-4",11,117,14,"x+2",
    "2ax",10609,4624,"uv and −uv",9951,16,"Sides 9 cm and 16 cm give the same area",
    "4x^2-28x+49",[-8,7],36
  ],[1,14,27,34],[1,2,3,4,5,8,10,12,14,16,18,20,21,23,24,26,27,29,30,31,32,33,34,35,36],3);
});

test("A factor pair must meet both tests and the area loss depends only on the shift",()=>{
  for(let a=-15;a<=15;a++)for(let b=-15;b<=15;b++){
    const trial=tryFactors9([a+b,a*b,b,a]);
    assert.equal(trial.score,2);
    assert.ok(trial.pairs.some(([u,v])=>u===Math.min(a,b)&&v===Math.max(a,b)));
  }
  for(let x=1;x<=110;x++)for(let d=0;d<Math.min(13,x);d++){
    const r=balance9([x,0,d]);
    assert.equal(r.square-r.area,d*d);
  }
  assert.ok(assessExpression(deck.fullLesson[26],["2xa"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[26],["xa+ax"]).correct);
});
