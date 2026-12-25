import test from "node:test";
import assert from "node:assert/strict";
import {discsFrames9Deck as deck} from "../src/lib/public-s9-discs-frames-and-rings-deck";
import {checkLesson} from "./public-lesson-checks";
import {discArray9,spiral9} from "../src/lib/public-s9-discs-frames-and-rings-tools";

test("Check disc coverage, spiral length and annular area",()=>{
  checkLesson(deck,[
    [324,81],"21.5",
    100,"21.5",[4,144],"It stays the same.",5,
    30,6,
    132,5,"They are equal.",
    "42.1",44,16
  ],[1,3,8,10,13],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],4);
});

test("Disc packing preserves the covered fraction. Each semicircle starts at the previous endpoint",()=>{
  for(let x=1;x<=10;x++)for(let y=1;y<=10;y++){
    const {area,gap,box,edge}=discArray9([42,x,y]);
    assert.ok(Math.abs(area/box-Math.PI/4)<1e-12);
    assert.ok(Math.abs(edge-42*Math.PI*y)<1e-10);
    assert.ok(Math.abs(area+gap-box)<1e-10);
  }
  for(let r=1;r<=10;r++)for(let k=1;k<=8;k++){
    const {parts,coefficient}=spiral9([r,k]);
    assert.equal(coefficient,k*(k+1)*r/2);
    parts.forEach(({start,end},i)=>{
      assert.equal(start,i?parts[i-1].end:0);
      assert.equal(Math.abs(end-start),2*r*(i+1));
    });
  }
});
