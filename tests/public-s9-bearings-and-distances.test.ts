import test from "node:test";
import assert from "node:assert/strict";
import {fix9Deck as deck} from "../src/lib/public-s9-bearings-and-distances-deck";
import {checkLesson} from "./public-lesson-checks";
import {signal9} from "../src/lib/public-s9-bearings-and-distances-tools";

test("read three-figure bearings and find a forward fix",()=>{
  checkLesson(deck,[
    "018","328","084","A ray from A",4,"11.3",
    6,"180","000",5,"217",
    75,540,90,240,1550,
    6,25,5,"No","Circle",[6,308],"E",4,
    270,"011",12
  ],[1,7,12,17,25],[1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27],9);
});

test("check orientation, scale and non-intersecting forward rays",()=>{
  const point=signal9([135,225,10,1]).fix;
  assert.ok(point&&Math.abs(point.x-5)<1e-8&&Math.abs(point.y-5)<1e-8);
  assert.equal(signal9([315,45,8,2]).fix,null);
  assert.equal(signal9([90,270,8,2]).fix,null);
  assert.match(signal9([45,0,4,3]).report,/BP ≈ 12 km/);
});
