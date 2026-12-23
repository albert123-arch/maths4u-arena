import test from "node:test";
import assert from "node:assert/strict";
import {furtherMovesDeck as deck} from "../src/lib/public-further-transformations-deck";
import {checkLesson} from "./public-lesson-checks";
import {follow,mirrorImage,signed} from "../src/lib/public-further-transformations-tools";

test("Use general centres, oblique mirrors and signed factors in order",()=>{
  checkLesson(deck,[
    [7,-4],[2,-6],0,[-1,6],[0,5],
    [-4,5],[6,-6],[-6,1],[2.5,3.5],270,
    [1,3],[-1,2],-2,[1,4],
    [4,3],[6,0],[-5,2,180],[1,3],[-1,-3,90],
    [6,-3],[8,-5],[-1,1],
    -3,[1,3],[6,-7,-2],
    [-3,1],[-2,6,0,2],
    [-10,4],[-2,4],
    [3,9],[-7,-1],[3,-4,1]
  ],[1,6,11,15,20,23,26,28,30],[1,3,5,6,8,10,11,12,14,15,17,19,20,21,22,23,24,25,26,27,28,29,30,31,32],6);
});

test("The mirror bisects the join normally, including non-unit slopes",()=>{
  for(let m=-2;m<=2;m++)for(let c=-6;c<=6;c++)for(let x=-4;x<=4;x++){
    const [a,b]=mirrorImage([x,3],m,c);
    assert.ok(Math.abs(b+3-m*(x+a)-2*c)<1e-8);
    assert.ok(Math.abs(a-x+m*(b-3))<1e-8);
  }
});
test("Reversing the instructions can matter even when orientation agrees",()=>{
  assert.deepEqual(follow([-2,5,3,0,0,1]).finish,[[-3,1]]);
  assert.deepEqual(follow([-2,5,3,1,0,1]).finish,[[-2,-4]]);
  assert.deepEqual(signed([-1,4,2,1,2,1,0,1]).finish,[[8,-5]]);
});
