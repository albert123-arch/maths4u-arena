import test from "node:test";
import assert from "node:assert/strict";
import {scaleArea9Deck as deck} from "../src/lib/public-s9-scale-and-area-factors-of-enlargement-deck";
import {checkLesson} from "./public-lesson-checks";
import {scaleCard9} from "../src/lib/public-s9-scale-and-area-factors-of-enlargement-tools";

test("Stage 9 distinguishes boundary and area factors when enlarging rectangles",()=>{
  checkLesson(deck,[
    [24,15],78,360,[6,36],"2k(a + b) and k²ab",16,
    49,7,120,160,"The two length ratios disagree",4,768,
    16,"21 cm by 12 cm",54,[1,-1],54,
    8,180,6
  ],[1,7,14,19],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],3);
});

test("ratios agree for linked factors and a stretch can have the same area",()=>{
  for(let k=1;k<=8;k++)for(let w=1;w<=16;w++)for(let h=1;h<=16;h++){
    const r=scaleCard9([w,h,k,1,1]);
    assert.equal(r.P,k*r.p);
    assert.equal(r.A,k*k*r.area);
    assert.equal(r.W*r.H,r.A);
  }
  const stretch=scaleCard9([2,6,4,1,0]);
  assert.equal(stretch.A,48);
  assert.equal(stretch.similar,false);
  assert.equal(scaleCard9([2,6,2,2,1]).A,stretch.A);
});
