import test from "node:test";
import assert from "node:assert/strict";
import {cancel9Deck as deck} from "../src/lib/public-s9-simplifying-algebraic-fractions-deck";
import {checkLesson} from "./public-lesson-checks";
import {shared9,tiles9,courtyard9} from "../src/lib/public-s9-simplifying-algebraic-fractions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("cancel whole factors without changing the original domain",()=>{
  checkLesson(deck,[
    "x + 4",[-4,1],"(x+5)/(x-1)","Undefined","3x^2/(4y)","-3xy^2/2","2/(3x^3)","6y^2","5y^2/(3x^2)",5,
    "3x+5",23,"4x+5","x − 2",[-1,2],"No, x is not a factor of either sum","3/2","(x-4)/(x+4)",1,1,[-3,2],
    "12x+36","x+3",-7,"(x-7)/(x+2)","(x+5)/(x-3)",5,-1,
    "4x/(3y^2)",-9,"2x+1"
  ],[1,11,22,29],[1,2,3,4,5,7,9,10,11,13,14,15,16,17,19,20,21,22,23,24,25,26,28,29,30,31],5);
});

test("The common zero stays excluded and area reconstructions use every strip exactly once",()=>{
  for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){
    const r=shared9([a,b,2,-a]);
    assert.ok(r.report.includes("has no value"));
    assert.equal(r.excluded.length,a===2?1:2);
  }
  for(let x=1;x<=10;x++)for(let d=1;d<=6;d++){
    const {side,one}=courtyard9([x,d]);
    assert.equal(side**2-x**2,4*one);
    assert.equal(tiles9([x,4,3,5]).area,3*x*x+17*x+20);
  }
  const answer=deck.fullLesson[2];
  assert.ok(assessExpression(answer,["(5+x)/(x-1)"]).correct);
  assert.ok(!assessExpression(answer,["(x^2+9x+20)/(x^2+3x-4)"]).correct);
  assert.ok(!assessExpression(answer,["(x+5)/(x+1)"]).correct);
});
