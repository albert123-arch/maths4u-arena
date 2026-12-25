import test from "node:test";
import assert from "node:assert/strict";
import {distanceUnits8Deck as deck} from "../src/lib/public-s8-converting-between-miles-and-kilometres-deck";
import {checkLesson} from "./public-lesson-checks";
import {distancePair8,trips8,ride8} from "../src/lib/public-s8-converting-between-miles-and-kilometres-tools";

test("Stage 8 compares distances in both directions including all nine opening checks",()=>{
  checkLesson(deck,[
    14.6,87,62.5,124,42,36,
    60,94,
    "It increases",1.6,
    "32 km",56,30,25.2,"Kilometres","A","40 km|40 000 m",13,1.4,4,
    "Multiply by 8/5",44,4,"Divide by 1.6",13.75,"5/8",6,1.2,68.8,200,10,3.125,22.5,112.5,1.5625,
    6,6.25,4,"2/5",7.5,200,17.8,12,80,
    56,3.2,"Multiply by 0.625|Divide by 8 then multiply by 5",12,6,0.4,0.225,22.5,[47.2,48.8],
    40,50,"Kilometres",24,[6,305],
    30,2.5,72
  ],[1,7,9,11,21,36,45,54,59],[1,4,6,7,8,9,10,11,14,17,20,21,24,26,28,36,39,42,44,45,47,49,53,54,55,57,58,59,60,61],8);
});

test("the double scale is reversible and time stays in minutes",()=>{
  for(const m of [.125,1,5,16.25,250,500]){
    const {km}=distancePair8([m,0]);
    assert.equal(distancePair8([km,1]).miles,m);
    assert.equal(trips8([m,km]).longer,"equal");
    assert.equal(trips8([m,km+.125]).longer,"B");
  }
  assert.deepEqual(ride8([72,120,1]),{kmh:72,mph:45,km:144,miles:90});
  assert.equal(ride8([50,30,0]).km,40);
});
