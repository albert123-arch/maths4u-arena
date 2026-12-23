import test from "node:test";
import assert from "node:assert/strict";
import {clockRectanglesDeck as deck} from "../src/lib/public-s7-clock-rectangles-deck";
import {checkLesson} from "./public-lesson-checks";
import {clockFamily,dialShape,pairCount} from "../src/lib/public-s7-clock-rectangles-tools";

test("Stage 7 clock rectangles project and diameter pairs",()=>{
  checkLesson(deck,[
    "0 to 6|4 to 10",[7,11,60],"30° and 60°",
    [4,3],[2,1,6],[15,3],[21,0],
    "Rectangle|Square|Rhombus","Rectangle with unequal adjacent sides","The diagonal from 2 to 9 misses the centre",[3,8],
    "10 marks",[28,4,24],
    [13,18,90],[36,0],9
  ],[1,4,8,12,14],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],3);
});

test("Distinct diameter selections and perpendicular pair counts",()=>{
  for(let n=4;n<=24;n++){
    const rectangles=new Set<string>(),squares=new Set<string>();
    for(let a=0;a<n;a++)for(let b=0;b<n;b++){
      const q=dialShape([n,a,b]);
      if(!q.length)continue;
      assert.equal(q[2]-q[0],n/2);
      assert.equal(q[3]-q[1],n/2);
      rectangles.add(q.join());
      if(q.every((x,i)=>!i||x-q[i-1]===n/4))squares.add(q.join());
    }
    assert.equal(rectangles.size,pairCount(n).total);
    assert.equal(squares.size,pairCount(n).squares);
  }
  assert.equal(clockFamily([0,0,1,2]),null);
  assert.deepEqual(clockFamily([9,6,0,2])?.angles,[105,90,75,90]);
  assert.ok(clockFamily([11,2,8,5])?.square);
});
