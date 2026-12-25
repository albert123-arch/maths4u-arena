import test from "node:test";
import assert from "node:assert/strict";
import {enlargeShapes8Deck as deck} from "../src/lib/public-s8-enlarging-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {expansion8,compareScale8} from "../src/lib/public-s8-enlarging-shapes-tools";

test("Stage 8 equal factors and centres of enlargement",()=>{
  checkLesson(deck,[
    15,10,"No, the side ratios differ",[9,1],[8,5],
    [4,2],[12,2],[4,6],[2,1],[14,1],[2,7],"20 by 8",40,
    1,0,[0,8],3,[-2,1],[0,3],"On one ray from (−1, 2)",
    [-6,8],[-7,7],[8,-2],[5,-13],[4,-13],[-14,-4],
    3,20,"The ratios are 3.5 and 4",90,[-1,0],[19,8],[3,-1],"3x − 4",
    [7,-7],4,[1,1]
  ],[1,6,14,21,27,35],[1,3,4,5,6,7,8,10,12,13,14,16,18,19,20,21,22,24,26,27,28,30,31,33,34,35,36,37],3);
});

test("scaling and recovering the centre agree for positive integer enlargements",()=>{
  for(const k of [2,3,4,5]){
    for(const [x,y,u,v] of [[2,1,2,1],[3,0,-1,4],[-2,-3,1,-1]]){
      const g=expansion8([x,y,u,v,k,1]);
      const [a,b]=g.image[0];
      assert.deepEqual(expansion8([x,y,a,b,k,1],true).centre,[u,v]);
      assert.equal(g.image[1][0]-a,4*k);
      assert.equal(g.image[2][1]-b,2*k);
    }
  }
  assert.equal(compareScale8([3,4,9,12]).same,true);
  assert.equal(compareScale8([3,4,9,11]).same,false);
});
