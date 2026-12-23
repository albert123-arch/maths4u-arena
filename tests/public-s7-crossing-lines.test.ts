import test from "node:test";
import assert from "node:assert/strict";
import {crossingLinesDeck as deck} from "../src/lib/public-s7-crossing-lines-deck";
import {checkLesson} from "./public-lesson-checks";
import {crossingLinesLabs,railAngles,thirdSector,tileRing} from "../src/lib/public-s7-crossing-lines-tools";

test("Stage 7 crossings, parallel lines and tiling a vertex",()=>{
  checkLesson(deck,[
    "C","A equals C|A and D total 180°",[133,47,133],[90,90],
    "Both are perpendicular to the path|Corresponding angles are equal",[62,118],[67,113],[128,52],[73,107],[74,106],[44,73,63],
    [119,119],[72,72],[64,116],[90,8],[8,98],"Alternate interior angles 69° and 69°|Same-side interior angles 69° and 111°",
    [96,109],[122,58,122],[124,107,51],
    [1,112],38,[53,91],"No, the third sector would be zero",[48,132],
    4,"60°|72°|120°",[80,30],[2,4],"Two A and two B",
    [43,137],[107,73],[72,108]
  ],[1,5,12,18,21,26,31],[1,2,3,4,5,6,8,10,11,12,13,14,16,17,18,19,20,21,23,24,25,26,27,29,30,31,32,33],7);
});

test("Six crossings account for 24 angles and two adjacent pairs always fit",()=>{
  for(let a=45;a<=80;a++)for(let b=45;b<=80;b++){
    const {left,right,apex}=railAngles([a,b]);
    assert.equal(apex+a+b,180);
    const all=Array(6).fill([...left,...right]).flat();
    assert.equal(all.length,24);
    assert.equal(all.reduce((s,x)=>s+x),6*360);
  }
  for(let a=30;a<=150;a++)assert.equal(tileRing([a,2,2]).gap,0);
  assert.equal(tileRing([70,4,1]).gap,-30);
  assert.equal(tileRing([70,4,0]).gap,80);
  assert.equal(thirdSector([112,67]),1);
  assert.match(crossingLinesLabs.s7ThreeLines.result([112,68]),/less than/);
});
