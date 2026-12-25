import test from "node:test";
import assert from "node:assert/strict";
import {triangularVolume8Deck as deck} from "../src/lib/public-s8-calculating-the-volume-of-triangular-prisms-deck";
import {checkLesson} from "./public-lesson-checks";
import {prismSection8,slidingPrism8,roofBlock8} from "../src/lib/public-s8-calculating-the-volume-of-triangular-prisms-tools";
import {projectSolid} from "../src/lib/public-solid-view";

test("Stage 8 moves parallel slices and finds measures from the prism volume",()=>{
  checkLesson(deck,[
    480,240,"b × h × L ÷ 2|(b × h ÷ 2) × L",
    18,300,120,420,126,72,"mm³",288,0,
    234,13500,15,2.25,
    52,728,240,105,"1/5",
    12,6,3,"6 and 10|12 and 5",72,12,
    7,9,480,8,122.4,"No",
    13.5,297,12
  ],[1,4,13,17,22,28,34],[1,2,3,4,6,9,11,12,13,15,16,17,19,21,22,24,26,27,28,29,32,33,34,35,36],4);
});

test("the sliding apex preserves the triangle and perpendicular distance between ends",()=>{
  for(const n of [0,10,50,70,100]){
    const m=slidingPrism8(8,5,12,n);
    assert.equal(m.faces.length,5);
    const [a,b,c,d]=m.points;
    const area=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/2;
    assert.ok(Math.abs(area*(a[2]-d[2])-240)<1e-8);
    for(const turn of [0,35,90,120,215,305])assert.ok(projectSolid(m,turn,24).visible.length);
  }
  const house=roofBlock8(8,5,12,4);
  assert.equal(house.faces.length,7);
  assert.equal(house.points[3][1]-house.points[1][1],9);
  assert.deepEqual(prismSection8([8,5,12],4),{end:20,roof:240,block:384,total:624});
});
