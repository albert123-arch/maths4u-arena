import test from "node:test";
import assert from "node:assert/strict";
import {axisMirrorDeck as deck} from "../src/lib/public-s7-reflecting-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {mirrorAcross} from "../src/lib/public-s7-reflecting-shapes-tools";

test("Reflect in both axes, measure matching distances and explain congruence",()=>{
  checkLesson(deck,[
    [3,-5,10],[-4,3,3],[-5,0,0],[-3,-2,1,-2,4],[-2,-1,2,-1,-2,-3],[1,2,1,0,1],
    [3,5,2],[0,1,0,-1,0],[-5,2,5,10],[0,-4,3,-4],[-2,-5,2,5],[0,6,0,-6],[-2,-3,-4,0,1,2],[2,-3,0],[-4,-3,8],[2,-3,-2,-3],
    [3,0,5],"The mirror is the y-axis|The halfway point is (0, 4)|P and its image are four units apart","From (2, 3) to (2, −3)|From (−5, −1) to (−5, 1)|From (4, 0) to (4, 0)",[1,5,-2,-4],[6,3,6],[0,1,-6],[-3,3,3],
    [-3,6,-3,-6],[-4.5,4.5],[-4,-3,4,3],
    "Corresponding lengths are equal|Corresponding angle sizes are equal|The image is congruent to the triangle","The top and bottom edges exchange positions|The outline covers exactly the same region|No vertex stays at its own position",[2,2,8],[1,4,10,6],[1,-2,4,8],
    [2,-5,4],[4,-3,3],[-4,-3,2,2]
  ],[1,7,17,24,27,32],[1,2,4,5,6,7,8,9,11,13,15,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,34],2);
});

test("Every image lies opposite its vertex and preserves every pairwise distance",()=>{
  for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)for(let axis=0;axis<2;axis++)for(let shape=0;shape<=3;shape++){
    const {object,image,fixed}=mirrorAcross([x,y,axis,shape,7]);
    assert.equal(fixed,image.filter((p,i)=>p[0]===object[i][0]&&p[1]===object[i][1]).length);
    object.forEach((p,i)=>{
      const q=image[i];
      assert.equal(p[axis],q[axis]);
      assert.equal(p[1-axis]+q[1-axis],0);
      object.forEach(([u,w],j)=>assert.equal((p[0]-u)**2+(p[1]-w)**2,(q[0]-image[j][0])**2+(q[1]-image[j][1])**2));
    });
  }
});
