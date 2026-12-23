import test from "node:test";
import assert from "node:assert/strict";
import {decimalStrategiesDeck as deck} from "../src/lib/public-s7-decimal-strategies-deck";
import {checkLesson} from "./public-lesson-checks";
import {equivalentPair,nearProduct,lineOrder} from "../src/lib/public-s7-decimal-strategies-tools";

test("Stage 7 · critique decimal strategies and compare orders",()=>{
  checkLesson(deck,[
    [2.5,8,20],7,[23.5,21.15],[4.8,6,0.8],
    34,23,28.5,13,29,[6.5,7],"4 × 9",
    18,6,18,
    120.65,56,23.52,98.05,56.12,
    "4.3","Use 26 + 10.4","54 − 3.6|36 + 14.4",[65,6.5,58.5],[180,9,189],120,
    4.65,[2.8,7,0.4],0.9,0.88,0.75,"3.9 ÷ 6",0.45,
    4.3,1.75,"Three pay $5.50 and one pays $5.51",[12,3.25],
    [106.25,637.5],[9,6],[12.5,148],
    16.5,95.55,0.45
  ],[1,5,12,15,20,26,33,37,40],[1,2,3,4,5,7,9,11,12,13,14,15,16,18,20,22,23,25,26,27,29,31,32,33,35,36,37,38,39,40,41,42],7);
});

test("Regrouping preserves products and cancellation preserves quotients",()=>{
  for(const a of [1,85,245,3700,9999])for(let b=1;b<=25;b++)for(let k=2;k<=10;k++){
    assert.equal(Number(equivalentPair([a,b,k,0]).answer.replace(".","")),a*b*k);
    const [x,y=1]=equivalentPair([a,b,k,1]).answer.split("/").map(Number);
    assert.equal(x*100*b*k,y*a*k);
  }
  for(let n=5;n<=99;n++){
    const p=nearProduct([175,n]);
    assert.equal(p.large+p.correction,175*n);
    assert.ok(Math.abs(p.delta)<=5);
  }
});
test("The least cost sufficient order is the only one at its price",()=>{
  const costs=[];
  for(let i=0;i<=20;i++)for(let j=0;j<=15;j++){
    const r=lineOrder([2750,1425,850,6,i,j]);
    assert.equal(r.total,63750);
    if(r.left>=0)costs.push([r.cost,i,j,r.left]);
  }
  costs.sort((a,b)=>a[0]-b[0]);
  assert.deepEqual(costs[0],[148,2,4,1250]);
  assert.ok(costs[1][0]>148);
});
