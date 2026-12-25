import test from "node:test";
import assert from "node:assert/strict";
import {highFives8Deck as deck} from "../src/lib/public-s8-high-fives-deck";
import {checkLesson} from "./public-lesson-checks";
import {edgeOfSquare8,maxTrial8} from "../src/lib/public-s8-high-fives-tools";

test("Project 5 checks all maximum counts and compares cumulative samples",()=>{
  checkLesson(deck,[
    [4,1],"5","3,2/5",
    [9,5],"16/25","9/25",[0.37,0.01],
    [5,5],[1,3,5,7,9],"7/25","16/25","B by 1",
    "2k − 1","9/100,19/100",7,"1/7",5,
    "11/36","117/500,15/64","3/25"
  ],[1,4,8,13,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],2);
});

test("every shaded edge matches the ordered pairs, including clipped rectangles",()=>{
  for(let a=2;a<=10;a++)for(let b=2;b<=10;b++)for(let k=1;k<=10;k++){
    let expected=0;
    for(let i=1;i<=a;i++)for(let j=1;j<=b;j++)if(Math.max(i,j)===k)expected++;
    assert.equal(edgeOfSquare8([a,b,k]).count,expected);
  }
});
test("recorded rounds agree with replay and ties only contribute once",()=>{
  assert.deepEqual(maxTrial8([5,6,1]).pairs,[[1,3],[3,2],[2,3],[4,2],[2,3],[5,5]]);
  assert.deepEqual(maxTrial8([5,10,1]).counts,[1,0,4,2,3]);
  assert.deepEqual(maxTrial8([5,25,1]).counts,[2,1,6,7,9]);
  assert.deepEqual([100,500].map(n=>maxTrial8([5,n,1]).counts.at(-1)),[36,185]);
  assert.equal(maxTrial8([8,500,1]).counts.at(-1),117);
  for(let n=2;n<=10;n++)assert.equal(maxTrial8([n,1000,100]).counts.reduce((a,b)=>a+b,0),1000);
});
