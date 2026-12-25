import test from "node:test";
import assert from "node:assert/strict";
import {reflecting8Deck as deck} from "../src/lib/public-s8-reflecting-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {fold8,matchingLines8} from "../src/lib/public-s8-reflecting-shapes-tools";

test("Stage 8 perpendicular joins and diagonal reflection gallery",()=>{
  checkLesson(deck,[
    "Vertically down",[-4,3],[-2,-6],[5,4],[-3,-2],[-4,-5],[2,5],[-3,4],[-0.5,4],
    [7,1],[3,1],[7,3],[-1,-5],[3,-5],[-1,-7],2,4,
    [8,16],4,[-5,3],[2,-3],[4,4],"2 right and 2 down",[6,2],"(-3, -3)",[7,0],[1,-5],
    [1,-1],[1,3],[3,-1],"x = 1",[4,2],[2,2],"No, the join is not perpendicular",
    [-3,-8],[3,8],[7,-2],[-4,4],[6,0],[-3,1.5],[-8,-5],[-6,-3],-8,[-1,1],[-1,-3],[-3,1],"A",[-6,5],[2,1],[5,2],[-5,-2],
    "x = 0","y = 0","y = x","y = −x","x = −3","y = 5","y = x","y = −x","x = 5.5","y = −2.5","x = 2|y = 2|y = x",3,[4,6],"No, the bisectors are different","y = x",
    [7,2],[-5,2],[-2,5],2,
    [-4,-3],[9,-3],-2
  ],[1,10,18,28,35,52,67,71],[1,3,5,8,10,12,14,16,18,20,22,25,27,28,30,32,34,35,37,39,42,46,50,52,54,56,59,61,64,66,67,69,70,71,72,73],3);
});

test("each moving point has the expected perpendicular bisector and a second fold restores the object",()=>{
  for(let i=0;i<4;i++)for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
    const {name,image:[q],feet:[m]}=fold8([x,y,i,1,0]);
    const [a,b]=q;
    assert.deepEqual(fold8([a,b,i,1,0]).image[0].map(t=>t||0),[x,y]);
    assert.equal([m[0]-1,m[1]-1,m[0]-m[1],m[0]+m[1]][i],0);
    if(x!==a||y!==b)assert.deepEqual(matchingLines8([x,y,a,b]),[name]);
  }
  assert.deepEqual(matchingLines8([1,2,5,4]),[]);
  assert.equal(fold8([-1,1,0,-1,1]).fixed,2);
});
