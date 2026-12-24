import test from "node:test";
import assert from "node:assert/strict";
import {areaUnitsDeck as deck} from "../src/lib/public-s7-converting-between-units-for-area-deck";
import {checkLesson} from "./public-lesson-checks";
import {scaleSquare,tiledCorner} from "../src/lib/public-s7-converting-between-units-for-area-tools";

test("Stage 7 converts area using two perpendicular length factors",()=>{
  checkLesson(deck,[
    [4.6,46],[105,1050],[6.8,0.68],[0.037,0.37],[9,900],[0.074,8.03],[208,20800],[10000,35000],[7,70],[305,3.05],[6120,0.00612],[2,4],[14,10],[15,10,150],
    16,[10,10,100],[40,60],"1/100",[100,100,10000],"1/4","Ten rows of ten 1 mm squares fill it.|Its sides are 10 mm, so its area is 10 × 10 mm².",1000000,100,
    [600,1900],[340,205],[9.25,0.48],[8000,17500],[2.6,0.045],[2400,240000],[185,0.0185],[60,6000],"3200 cm²|320 000 mm²",[820,60],
    [800,8],[9000,0.9],[200,1600,0.16],[30,900,0.09],[16,144,1.44],[2350,0.235],[12500,8300,0.83],[300,240],[2800,35],[4800,16],[23000,100],"It covers half a square metre.",
    [96,6],[2,8,4],[20,15,300],[9,45],[75000,120],[6,57,14.25],"14 × 10 − 4 × 3|10 × 3 + 14 × 7|10 × 10 + 4 × 7",10,
    [10,100],0.086,[80,7.2]
  ],[1,15,24,34,46,54],[1,4,7,10,13,14,15,16,18,19,21,22,23,24,26,28,30,32,34,36,40,42,45,46,48,49,51,52,53,54,55,56],5);
});

test("row counts and clipped corners agree with a separate tile count",()=>{
  for(const [pair,factor] of [100,10000,1000000,10000].entries()){
    assert.deepEqual([0,1,2].map(k=>scaleSquare([pair,k]).marked),[1,Math.sqrt(factor),factor]);
  }
  for(let x=2;x<=18;x++)for(let y=2;y<=15;y++)for(const w of [0,3,12])for(const h of [0,5,12]){
    const top=Math.min(y-1,h),left=Math.max(1,x-w);
    assert.equal(tiledCorner([x,y,w,h,35]).cm2,(top*left+(y-top)*x)*1225);
  }
});
