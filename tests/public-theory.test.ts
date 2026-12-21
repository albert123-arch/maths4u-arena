import test from "node:test";
import assert from "node:assert/strict";
import {theoryDeck as deck} from "../src/lib/public-theory-deck";
import {checkLesson} from "./public-lesson-checks";
import {chooseCards,theoryLabs,wheel} from "../src/lib/public-theory-tools";

test("8.2 equal outcomes, repeated symbols, predictions and three exits",()=>{
  checkLesson(deck,[
    "One ticket from a well-mixed set of identical tickets|One sector on a fair spinner with equal sectors","2/9","2/5","1/5,3/10",
    "3/10","4/9,1/2","5/9",3,
    "5/12,1/3,1/4","5/12,1/6","Change two A sectors to C",5,
    "5/6","13/20","1 − 3/12|2/12 + 7/12|3/4","No whole number of cards works",
    "1/2","9/16",40
  ],[1,5,9,13,17],[1,2,4,5,6,8,9,10,11,12,13,14,15,16,17,18,19],3);
});
test("Every card belongs to precisely one side of the event boundary",()=>{
  for(let n=1;n<=24;n++)for(let rule=1;rule<=4;rule++)for(let k=2;k<=24;k++){
    const m=chooseCards([n,rule,k,0]),rest=chooseCards([n,rule,k,1]);
    assert.equal(m.count+rest.count,n);
    assert.ok(m.selected.every((v,i)=>v!==rest.selected[i]));
  }
  assert.deepEqual(chooseCards([10,2,3,0]).selected,[false,true,true,false,true,false,true,false,false,false]);
  assert.equal(chooseCards([20,4,20,0]).count,6);
  assert.match(theoryLabs.thBag.result([0,0,0]),/empty/);
});
test("All equal-sector layouts use the same reproducible spin positions",()=>{
  assert.deepEqual(wheel([5,4,12]).totals,{A:2,B:4,C:6});
  for(let a=0;a<=6;a++)for(let b=0;b<=6;b++){
    const {marks,totals,pointer}=wheel([a,b,120]);
    assert.equal(marks.filter(x=>x==="C").length,12-a-b);
    assert.equal(totals.A+totals.B+totals.C,120);
    assert.equal(pointer,wheel([5,4,120]).pointer);
  }
});
