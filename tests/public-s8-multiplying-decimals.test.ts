import test from "node:test";
import assert from "node:assert/strict";
import {scaledProductsDeck as deck} from "../src/lib/public-s8-multiplying-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {areaParts,factorPairs,pairedProduct} from "../src/lib/public-s8-multiplying-decimals-tools";

test("Stage 8 signed decimal products and estimates",()=>{
  checkLesson(deck,[
    "0.7 × 0.4",[222,22.2],[344,3.44],[54,0.54],[12.24,122.4],[5.94,0.54],[6.12,0.68],[212,0.0212],[8.2,0.82],[1.8,0.18],
    [21.6,-21.6],[-5.8,2.2],[-2.1,2.1],[-0.72,-0.072],[0.084,0.84],[-4.25,-1.05],[0,-6.04],[-7.14,7.14],[-1.8,-0.18],"0.036","It stays negative and moves closer to zero",
    [0.7,0.07],[7,70],[-4,4],[0.6,0.06],[8,0.8],[-4,4],[9.43,0.943],[0.7,49],
    [0.8,8],[0.08,8],[12,1.2],[0.07,0.7],[0.3,3],[40,0.004],[120,0.012],[0.345,34.5],[10,84],[0.6,0.6],[0.72,0.0072],"(10a)(b ÷ 10)","The answer must be less than 0.6",
    [0.28,8.88],[0.8,5.6],[26,25.48],[1.9,0.19],[3090,3.09],[2.3,11.5],[1.3,7.8],"1.152","0.84 × 0.3","0.09",0.06,0.8,4.41,
    [24,25.42],[-28,-27.23],[0.15,0.1488],[-4.2,-4.176],[30,33.48],[0.018,0.01656],[16,15.99],[8,8.051],[-9,-9.28],[5,5.3784],[0.003,0.003276],
    [-14,-12.92],[9,0.09],4.48
  ],[1,11,22,30,43,56,67],[1,2,4,6,8,10,11,13,15,16,18,19,21,22,24,26,28,29,30,31,33,35,37,39,41,42,43,45,47,49,51,53,55,56,58,59,61,63,64,66,67,68,69],4);
});

test("area cells, signed calculations and compensating pairs",()=>{
  for(let a=1;a<=99;a++)for(let b=1;b<=99;b++){
    assert.equal(areaParts([a,b]).total,a*b);
    for(const [x,y] of factorPairs([a,b,2]))assert.ok(Math.abs(+x * +y-a*b/100)<1e-9);
  }
  assert.equal(pairedProduct([-72,2,58,1]).exact,"-4.176");
  assert.equal(pairedProduct([-72,2,58,1]).estimate,-4.2);
  assert.equal(pairedProduct([-41,1,-39,1]).estimate,16);
  assert.equal(pairedProduct([63,3,52,3]).exact,"0.003276");
});
