import test from "node:test";
import assert from "node:assert/strict";
import {translateShapes8Deck as deck} from "../src/lib/public-s8-translating-2d-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {imageTest8,vectorTrace8} from "../src/lib/public-s8-translating-2d-shapes-tools";

test("Stage 8 column vectors, corresponding corners and inverse moves",()=>{
  checkLesson(deck,[
    "6 right and 2 down",[-3,-7],[-4,6],[3,4],[5,-5],[0,-5],
    [5,-6],[2,-1],[6,-1],[2,1],4,[-4,2],[-1,2],[-1,4],[-4,4],
    [-7,4],[9,0],[-9,7],[-2,1],[2,1],[-2,3],[-5,1],
    4,4,[3,-1],"A translation","Congruent but not a translation","No, the third move is different",
    [-6,4],[1,5],"Same lengths, no translation",4,[1,-3],[7,6],
    [7,-5],[0,11],[-11,0],[-3,7],[-3,-4],[-2,7],[-6,4],[-5,2],[4,-3],[0,0],
    [3,-3],[-7,8],[-3,1]
  ],[1,7,16,23,29,35,45],[1,2,3,6,7,8,10,12,15,16,18,20,22,23,25,26,27,28,29,31,33,34,35,37,39,42,44,45,46,47],4);
});

test("compare the actual edge lengths of each candidate against the classification",()=>{
  const distances=(vertices:number[][])=>vertices.map(([x,y],i)=>{
    const [u,v]=vertices[(i+1)%vertices.length];
    return (u-x)**2+(v-y)**2;
  });
  for(const mode of [0,1,2,3,4]){
    const g=imageTest8([-1,2,5,-7,mode]);
    assert.equal(g.same,mode===0);
    assert.equal(g.congruent,distances(g.start).every((n,i)=>n===distances(g.end)[i]));
  }
  const g=vectorTrace8([-3,7,6,-2,3,50]);
  for(const [i,[x,y]] of g.start.entries())assert.deepEqual(g.position[i],[x+3,y-1]);
});
