import test from "node:test";
import assert from "node:assert/strict";
import {scaleMixedDeck as deck} from "../src/lib/public-s8-multiplying-an-integer-by-a-mixed-number-deck";
import {checkLesson} from "./public-lesson-checks";
import {scaledParts} from "../src/lib/public-s8-multiplying-an-integer-by-a-mixed-number-tools";

test("Stage 8 partitioning, area and the first whole product",()=>{
  checkLesson(deck,[
    21,45,28,40,69,
    [30,2],[28,10],"20,15/8",[23,46],[32,2],[6,26],
    [8,1,2],[5,5,7],[20,1,4],[33,1,2],[28,30.8],[18,3,4],[3.75,15.75],
    17,[6,38],[46.5,3.5],17,26,[27,1,3],[9,5,8],12,3,
    [40,39],[2,82],[44,55],[48,3.5],
    [3,14],[4,15],[3,5],[15,37],"No",[4,8],4,
    [21,19.5],[9.5,19],5,2.5,12,
    44,[13,7,8],5
  ],[1,6,12,19,28,32,39,44],[1,2,4,5,6,8,9,10,11,12,14,16,18,19,21,22,24,27,28,29,31,32,34,36,37,38,39,42,43,44,45,46],3);
});

test("Exhaustive multiplier search matches reduction for every fractional part",()=>{
  for(let d=2;d<=16;d++)for(let p=1;p<d;p++)for(const w of [1,6,12]){
    const {first,multiple}=scaledParts([1,w,p,d]);
    for(let n=1;n<=24;n++){
      const {whole,units,total}=scaledParts([n,w,p,d]);
      assert.equal(total,whole*d+units);
      assert.equal(total%d===0,n%first===0);
      if(n===first)assert.equal(multiple,total/d);
    }
  }
  assert.equal(scaledParts([6,3,4,4]).proper,false);
});
