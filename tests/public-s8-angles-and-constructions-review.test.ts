import test from "node:test";
import assert from "node:assert/strict";
import {angleReview8Deck as deck} from "../src/lib/public-s8-angles-and-constructions-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {angleReview8Labs} from "../src/lib/public-s8-angles-and-constructions-review-tools";

test("Stage 8 review of transversals, exterior angles and bisectors",()=>{
  checkLesson(deck,[
    [69,46],[66,114],[43,43],66,"AOB = COD",
    [107,116],[41,75],[72,54],"AC and BC",
    "ASA",38,[84,96],
    2,40,[50,90],
    [72,2],106,53,
    4,"Two interior angle bisectors","An obtuse triangle",
    71,75,56.5
  ],[1,6,10,13,16,19,22],[1,2,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24],10);
});

test("Moving the crossing leaves all angles fixed and changing one slope updates adjacent angles",()=>{
  const read=angleReview8Labs.s8TwoRails.result;
  for(const a of [32,51,75])for(const b of [32,48,75]){
    assert.equal(read([a,b,50,0]),read([a,b,115,1]));
    const top=Math.acos(-Math.cos((a+b)*Math.PI/180))*180/Math.PI;
    assert.ok(read([a,b,84,1]).includes("COD = "+Math.round(top)+"°"));
  }
});
