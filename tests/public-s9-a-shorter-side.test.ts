import test from "node:test";
import assert from "node:assert/strict";
import {shorterSide9Deck as deck} from "../src/lib/public-s9-a-shorter-side-deck";
import {checkLesson} from "./public-lesson-checks";
import {tileDesign9,tileRatio9} from "../src/lib/public-s9-a-shorter-side-tools";

test("Recover a shorter side and compare rectangles with equal diagonals",()=>{
  checkLesson(deck,[
    7,"~\\sqrt{26^2-10^2}~",15,"10.72",
    120,"12|15|20",
    12,12,8,
    [24,20],132,
    15,9,
    9,24,28
  ],[1,5,7,10,12,14],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],6);
});

test("Tile constraints exclude zero area and ratio scaling preserves the specified diagonal",()=>{
  assert.equal(tileDesign9([25,25,7]).valid,false);
  assert.equal(tileDesign9([25,7,26]).valid,false);
  assert.deepEqual(tileDesign9([25,7,15]),{left:576,right:400,valid:true});
  for(let x=1;x<=15;x++)for(let y=1;y<=15;y++)for(const d of [1,12,39,65]){
    const {width,height}=tileRatio9([x,y,d]);
    assert.ok(Math.abs(width**2+height**2-d**2)<1e-9);
    assert.ok(Math.abs(width/height-x/y)<1e-10);
  }
});
