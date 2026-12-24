import test from "node:test";
import assert from "node:assert/strict";
import {axisParallelsDeck as deck} from "../src/lib/public-s7-lines-parallel-to-the-axes-deck";
import {checkLesson} from "./public-lesson-checks";
import {edges} from "../src/lib/public-s7-lines-parallel-to-the-axes-tools";

test("Separate constant coordinates, perpendicular distances, centres and rectangular areas",()=>{
  checkLesson(deck,[
    [-3,-3,-3],"y = −4","(5, −1)|(5, 0)|(5, 4)","Horizontal|Three units above the x-axis|Parallel to the x-axis",[-5,2],[0,-6,6],
    "x = −1","y = 0","x = −4|x = 0","The side is 6|The centre has x = −2","x = 1|x = 3|y = 0|y = 2",
    "The y-axis|x = 0",[7,-0.5],"y = −2",[-5,5],[5,-1,5],"It is horizontal",
    "(−3, −2)|(4, 5)|(−3, 5)|(4, −2)",[-5,-1,2,4],"(2, 2)|(−2, 2)|(2, −2)|(−2, −2)","y = 1","x = 3","y = −2|y = 4","x = −2",[5,-3],[-4,-2,7],
    "x = −6","y = −5","y = 0","x = −2 and x = 4",[9,5,45],"x = −3, 2 and y = 0, 5","x = 4","The width is zero","y = 1",
    [6,3],[3,7],[3,1,2],[-1,1],[-2,4,-5,1],"(−3, 0)","The side is 6|The bottom edge is y = −4|The area is 36",
    "x = −3",[-1,-2,5],[2,4,16]
  ],[1,7,12,18,27,36,43],[1,2,4,5,6,7,9,10,11,12,13,15,17,18,19,20,22,24,26,27,29,31,33,35,36,38,40,42,43,44,45],3);
});

test("Reversing boundary order preserves the same rectangle and centre",()=>{
  for(let left=-6;left<=6;left++)for(let right=-6;right<=6;right++){
    for(let low=-6;low<=6;low++)for(let high=-6;high<=6;high++){
      const r=edges([left,right,low,high],false);
      assert.equal(r.area,Math.abs((left-right)*(high-low)));
      assert.equal(r.x*2,left+right);
      assert.equal(r.y*2,low+high);
      assert.equal(r.area===0,left===right||low===high);
    }
  }
  for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let h=1;h<=3;h++){
    const r=edges([x,y,h,0],true);
    assert.equal(r.area,4*h*h);
    assert.deepEqual([r.x,r.y],[x,y]);
    assert.ok(r.left>=-6&&r.right<=6&&r.low>=-6&&r.high<=6);
  }
});
