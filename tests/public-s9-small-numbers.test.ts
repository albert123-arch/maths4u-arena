import test from "node:test";
import assert from "node:assert/strict";
import {smallNumbers9Deck as deck} from "../src/lib/public-s9-small-numbers-deck";
import {checkLesson} from "./public-lesson-checks";
import {microscope9} from "../src/lib/public-s9-small-numbers-tools";

test("Use negative indices and compare small measurements",()=>{
  checkLesson(deck,[
    0.0063,"0.00001",0.000804,7200,[3.06,-5],
    [6,-5],0.0000069,[9.5,-1],[8,-7],[6.4,-8],[5.2,-6],
    [2.8,-4],0.00028,[4.2,-3],0.0042,[5.9,-4],0.00059,[3,-5],0.00003,
    [1.2,-1],240,[1.08,-4],[6.3,-6],42,65,40,
    "~(2\\times10^{-3})(3\\times10^{-2})~|~60\\times10^{-6}~","~(1.5\\times10^{-4})\\div(5\\times10^{-2})~","0.00000056",-6,"A only","~9\\times10^{-6}<2\\times10^{-5}~",
    [7.12,-5],560,[1.8,-5]
  ],[1,6,12,20,27,33],[1,2,3,4,5,6,8,9,11,12,13,14,16,18,19,20,21,23,24,25,26,27,28,29,31,32,33,34,35],7);
});

test("Magnification preserves ratios and clips only images strictly longer than the display",()=>{
  for(let z=0;z<=9;z++){
    const {a,b,ratio}=microscope9([1,-5,2,-6,z]);
    assert.equal(a.mm,String(10**(z-2)));
    assert.equal(a.cropped,z>4);
    assert.equal(a.visible,Math.min(100,10**(z-2)));
    assert.equal(b.cropped,z>4);
    assert.equal(ratio.text,"5 × 10⁰");
  }
});
