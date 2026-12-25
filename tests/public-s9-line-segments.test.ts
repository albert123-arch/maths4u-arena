import test from "node:test";
import assert from "node:assert/strict";
import {segments9Deck as deck} from "../src/lib/public-s9-line-segments-deck";
import {checkLesson} from "./public-lesson-checks";
import {divideLine9,kitePoints9,shrinking9} from "../src/lib/public-s9-line-segments-tools";

test("Stage 9 locates points on segments and extensions using signed steps",()=>{
  checkLesson(deck,[
    [12,-9],15,[-1,4],[3,1],[-1,3],[4,-3],[3,2],
    [-2,-2],[1.5,1.5],[11,-4],[15,0],[6,-10],[-8,4],[-4.5,6.5],[-7,0],[0,-12],[11,-4],[2,1],[-3,1],
    [-6,9],[-16,24],[-40,60],17,[-9,13.5],"(-5, 7.5)",[8,-4],[-7,16],[-1,2],1,6,"On the line beyond the segment",
    [8,16],[4,24],[2,28],31,[-4,8],-2,32,"y = 32 − 2x",
    [3,3],[-11,7],[1.5,21]
  ],[1,8,20,32,40],[1,2,3,5,6,7,8,10,11,14,17,18,19,20,22,25,28,30,31,32,34,36,38,39,40,41,42],3);
});

test("ratio division preserves endpoints and tower corners have a common slope",()=>{
  for(let d=1;d<=12;d++){
    const line=divideLine9([-5,7,7,-2,d,26]);
    assert.deepEqual(line.point(0),[-5,7]);
    assert.deepEqual(line.point(d),[7,-2]);
    for(let j=-6;j<=26;j++){
      const [x,y]=line.point(j);
      assert.ok(Math.abs(3*(x+5)+4*(y-7))<1e-8);
    }
  }
  const shape=kitePoints9([2,1,5,7,4]);
  assert.deepEqual(shape.vertices[3],[-3,1]);
  for(let n=1;n<=7;n++){
    const steps=shrinking9([16,n]);
    const [x,y]=steps.corner(n);
    assert.equal(y+2*x,32);
    assert.equal(y,steps.squares.reduce((t,r)=>t+r.width,0));
  }
});
