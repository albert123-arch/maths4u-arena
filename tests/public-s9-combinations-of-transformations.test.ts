import test from "node:test";
import assert from "node:assert/strict";
import {routes9Deck as deck} from "../src/lib/public-s9-combinations-of-transformations-deck";
import {checkLesson} from "./public-lesson-checks";
import {matchRoute9,runRoute9} from "../src/lib/public-s9-combinations-of-transformations-tools";

test("compare two-step movements and explain congruence",()=>{
  checkLesson(deck,[
    [4,3],[4,-5],[1,5],[1,-5],[-2,-3],[1,-1],
    [-2,-3],[-2,3],[2,-3],"Reflection in y = x",[-5,1],[9,1],[1,1],"Translation 4 units right",
    [4,1],[-2,1],[1,3],[4,5],[10,6],"Move 4 right and reflect in the x-axis",
    [-1,5],"Reflect in the y-axis, then turn 90° anticlockwise",[-2,2]
  ],[1,7,15,21],[1,2,3,4,5,6,7,8,10,11,12,14,15,16,17,18,19,20,21,22,23],2);
});

test("All pairs preserve every side and reversing the two steps matches a swapped route",()=>{
  const sides=(p:number[][])=>p.map(([x,y],i)=>(x-p[(i+1)%p.length][0])**2+(y-p[(i+1)%p.length][1])**2);
  for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){
    const r=runRoute9([1,2,1,a,b,0]);
    assert.deepEqual(sides(r.finish),sides(r.start));
    assert.deepEqual(r.reverse,runRoute9([1,2,1,a,b,1]).finish);
  }
  [[1,2],[3,5],[2,4],[3,8]].forEach(([a,b],i)=>assert.equal(matchRoute9([i+1,a,b]).hits,3));
});
