import test from "node:test";
import assert from "node:assert/strict";
import {complementDeck as deck} from "../src/lib/public-complement-deck";
import {checkLesson} from "./public-lesson-checks";
import {complementLabs,grouping} from "../src/lib/public-complement-tools";

test("8.3 complements, observations and inverse expectations",()=>{
  checkLesson(deck,[
    "Five days or more","9/16",0.015,[0.53,0.31],"Rolling 1, 2, 4 or 5|Rolling neither 3 nor 6",
    "4/5","7/20","20,7/8","The chance of a booked record is 0.65|The chance of a non-walk-in record is 0.76",18,0.87,
    30,[153,27],42.3,555,[252,12],
    150,"33/40",10,"No number of trials works",
    "18/25","13/20",550
  ],[1,6,12,17,21],[1,2,4,5,6,8,9,11,12,13,15,16,17,18,19,20,21,22,23],3);
});
test("Excluding a row never changes the denominator",()=>{
  for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=20;c++){
    const rows=[a,b,c];
    for(const i of [1,2,3]){
      const {n,k,rest}=grouping([...rows,i]);
      assert.equal(n,a+b+c);
      assert.equal(rest,n-k);
      assert.equal(rest,rows[i%3]+rows[(i+1)%3]);
    }
  }
  assert.match(complementLabs.coTable.result([0,0,0,2]),/Record at least one/);
  assert.match(complementLabs.coBalance.result([0,0]),/Add at least one/);
});
test("Zero, fractional and inverse expected counts",()=>{
  assert.match(complementLabs.coPlan.result([100,800,1]),/Expected not A = 0/);
  assert.match(complementLabs.coPlan.result([6,45,1]),/42.3.*2.7/);
  assert.match(complementLabs.coPlan.result([92,550,1]),/44.*506/);
});
