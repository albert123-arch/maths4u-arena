import test from "node:test";
import assert from "node:assert/strict";
import {hectaresDeck as deck} from "../src/lib/public-s7-using-hectares-deck";
import {checkLesson} from "./public-lesson-checks";
import {landGrid,fieldSize} from "../src/lib/public-s7-using-hectares-tools";

test("Stage 7 land grids, area units, plans and boundaries",()=>{
  checkLesson(deck,[
    [100,100,10000],[10,100,1000],[100,0.01],[5000,0.5],[10000,1,500],[10000,250],
    [40000,110000],[3000,600],[37,3700,0.37],[14000,20800],[6.5,0.72],[0.035,0.965],[52700,5.27],[8200,300],[27500,25700,2.57],[2.4,4800,0.48],
    [1000,10,100],[1000000,1000000],[0.24,24,100],[60,9],[0.43,1.58],[307,3.07],[32.6,0.326],[48,35,350000],[250000,25,0.25],
    "100 × 100|250 × 40|500 × 20","Ten hectares make just one row.|There are ten rows with ten hectares each.",[350,200,7],5.5,700,2500,[3.84,2,1.84],
    7300,[15,150000],80
  ],[1,7,17,26,33],[1,2,4,5,6,7,9,11,12,14,16,17,18,19,21,23,24,25,26,27,28,29,31,32,33,34,35],4);
});

test("land conversion and partition checks include empty and full frames",()=>{
  for(const km of [0,1])for(let n=0;n<=100;n++){
    const rows=Math.min(9,Math.floor(n/10)),a=landGrid([km,rows,n-rows*10]);
    assert.equal(a.ha,km?n:n/100);
    assert.equal(a.km2,km?n/100:n/10000);
  }
  for(let count=1;count<=10;count++){
    const f=fieldSize([250,40,count]);
    assert.equal(f.ha,1);
    assert.equal(f.boundary,580);
    assert.ok(Math.abs(f.strip*count-10000)<1e-9);
  }
});
