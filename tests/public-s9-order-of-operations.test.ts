import test from "node:test";
import assert from "node:assert/strict";
import {order9Deck as deck} from "../src/lib/public-s9-order-of-operations-deck";
import {checkLesson} from "./public-lesson-checks";
import {powerBranches9} from "../src/lib/public-s9-order-of-operations-tools";

test("Compare three algebraic operation paths and challenge a false identity",()=>{
  checkLesson(deck,[
    [26,48],36,
    6,"20 + 16|11 − 5",
    [-28,44],
    [23,41,8],"−2|1|3",
    6,7,-25
  ],[1,3,5,6,8],[1,2,3,4,5,6,7,8,9,10],5);
});

test("The three branches apply square and cube to exactly the marked group",()=>{
  for(let x=-10;x<=10;x++)for(let m=1;m<=6;m++)for(let k=-10;k<=10;k++)for(const p of [2,3]){
    const f=(t:number)=>p===2?t*t:t*t*t;
    assert.deepEqual(powerBranches9([x,m,k,p]),[m*f(x)+k,f(m*x)+k,m*f(x+k)]);
  }
});
