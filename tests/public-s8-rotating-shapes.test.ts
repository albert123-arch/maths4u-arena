import test from "node:test";
import assert from "node:assert/strict";
import {rotating8Deck as deck} from "../src/lib/public-s8-rotating-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {hunt8,rotate8,sweep8} from "../src/lib/public-s8-rotating-shapes-tools";

test("Stage 8 rotation centres, direction and equivalent descriptions",()=>{
  checkLesson(deck,[
    "90° clockwise about (0, 0)",[2,5],5,[3,3],[3,-7],[2,-4],
    [0,0],[-2,1],[-2,5],[-4,1],"A′",[5,2],[7,6],"270° anticlockwise",[4,5],
    [3,4],[1.5,4.5],[4,0],[4,6],[-2,1],[3,5],[1,-1],[3,-2],"(3, 4)","No, the second centre is (2, 3)",
    "90° clockwise","90° anticlockwise","180°","90° anticlockwise","90° clockwise","90° anticlockwise about (1, 1)","Direction",
    "No, a side length changed","No, the radius changed",90,
    [5,6],[-2,1],"90° clockwise"
  ],[1,7,16,26,33,36],[1,2,3,5,6,7,8,10,12,14,15,16,18,19,20,22,23,26,28,30,32,33,34,35,36,37,38],2);
});

test("all three recovered pins map the original point to its image and preserve the radius",()=>{
  for(const [x,y,u,v] of [[-3,4,6,-5],[1,0,1,0],[1.5,-3,2,5],[-12,12,12,-12]]){
    for(const m of [0,1,2]){
      const {centre,p,q,angle}=hunt8([x,y,u,v,m]);
      const dest=rotate8(p,centre,angle);
      assert.ok(Math.hypot(dest[0]-u,dest[1]-v)<1e-8);
      assert.equal(Math.hypot(p[0]-centre[0],p[1]-centre[1]),Math.hypot(q[0]-centre[0],q[1]-centre[1]));
    }
  }
  for(let a=0;a<=360;a+=5){
    const {image}=sweep8([3,-2,0,2,a,1,1]);
    assert.ok(Math.abs(Math.hypot(image[0][0],image[0][1]-2)-5)<1e-8);
    assert.ok(Math.abs(Math.hypot(image[1][0]-image[0][0],image[1][1]-image[0][1])-4)<1e-8);
  }
});
