import test from "node:test";
import assert from "node:assert/strict";
import {turnShapesDeck as deck} from "../src/lib/public-s7-rotating-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {rotatedTiles,turnedOutline} from "../src/lib/public-s7-rotating-shapes-tools";

test("Rotate around given centres and count the area shared by congruent images",()=>{
  checkLesson(deck,[
    [0,5,5],[4,0,0,-4],[-1,4,1,-4],[2,-3,3,2],[-1,-1,-4,-1,-1,-3],[-1,-2,-1,1,3],[0,-3,2,0,1],"90 degrees clockwise about the origin|180 degrees about (2, 1)|90 degrees anticlockwise about (0, 3)",
    [4,3,6],[-3,1,5],[5,4,-6,-6],[-3,4,-2,-2],[2,-4,4,-7],[-1,-2,-2,-5],[-1,2,-1,6,-3,2],[-1,0,-1,-4,4],[9,-1,6,-3],[5,2,4,3],
    [8,0,16],[2,2,4,12],[2,2,26],[12,12,36],[9,4,14],[4,0,0,16],[4,20],
    [-5,3,-3,-5,5,-3],[3,1,1,-3,-1,3],[-1,-2,-1,-5,1,-2],"Every image is congruent to the original|A half turn gives the same final position in either direction|Four quarter turns in one direction restore every vertex",[270,90,-2,-4],
    [6,2,2,-6],[3,-2,-1,5],[12,4,20]
  ],[1,9,19,26,31],[1,2,3,5,7,8,9,10,12,13,15,16,19,20,21,23,24,25,26,27,28,29,30,31,32,33],3);
});

test("Rotated cell centres independently reproduce every shared area",()=>{
  for(let w=1;w<=8;w++)for(let h=1;h<=8;h++)for(let a=-3;a<=8;a++)for(let b=-3;b<=8;b++)for(let k=0;k<4;k++){
    let counted=0;
    for(let i=0;i<w;i++)for(let j=0;j<h;j++){
      let x=i+.5-a,y=j+.5-b;
      for(let m=0;m<k;m++)[x,y]=[-y,x];
      if(x+a>0&&x+a<w&&y+b>0&&y+b<h)counted++;
    }
    const g=rotatedTiles([w,h,a,b,k]);
    assert.equal(g.shared,counted);
    assert.equal(g.covered+counted,2*w*h);
  }
});
test("The same half turn and restored outlines in both directions",()=>{
  for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)for(const s of [0,1]){
    const a=turnedOutline([x,y,s,4,0]).frames,b=turnedOutline([x,y,s,4,1]).frames;
    assert.deepEqual(a,b.reverse());
    assert.deepEqual(a[0],a[4]);
  }
});
