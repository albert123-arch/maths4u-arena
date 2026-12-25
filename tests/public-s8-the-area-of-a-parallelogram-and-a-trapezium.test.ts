import test from "node:test";
import assert from "node:assert/strict";
import {areaTrapezium8Deck as deck} from "../src/lib/public-s8-the-area-of-a-parallelogram-and-a-trapezium-deck";
import {checkLesson} from "./public-lesson-checks";
import {trapezium8,areaTarget8} from "../src/lib/public-s8-the-area-of-a-parallelogram-and-a-trapezium-tools";

test("Stage 8 rearranges and measures parallelograms and trapezia, with a missing length check",()=>{
  checkLesson(deck,[
    36,"12 m|8 m",45,
    120,60,"(a + b) × h ÷ 2",91,19.5,"Area|Perpendicular height",
    12,63,"Two trapezia",44,[18,30],"2/5",30,
    40,42,112,34,2.4,288,12.5,
    100,"60 to 80 m²","14 and 6, height 6","A|B",8,8,
    72,157.5,17
  ],[1,4,10,17,24,30],[1,2,3,4,6,8,9,10,12,14,16,17,19,20,22,23,24,26,28,29,30,31,32],3);
});

test("splitting a trapezium into triangles works for either orientation",()=>{
  for(const b of [4,9,14,15.5])for(const a of [3,4,8,19])for(const h of [1,3.5,11]){
    const area=Math.min(a,b)*h+Math.abs(a-b)*h/2;
    assert.equal(trapezium8([b,a,h]).area,area);
    assert.equal(trapezium8([a,b,h]).twice,2*area);
    assert.deepEqual(areaTarget8([b,a,h,area]),{area,gap:0,missing:h});
  }
});
