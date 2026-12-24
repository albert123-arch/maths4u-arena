import test from "node:test";
import assert from "node:assert/strict";
import {multiplier8Deck as deck} from "../src/lib/public-s8-using-a-multiplier-deck";
import {checkLesson} from "./public-lesson-checks";
import {applyPercent,compareOffers,traceChanges,tankReadings} from "../src/lib/public-s8-using-a-multiplier-tools";

test("Stage 8 percentage multipliers, comparisons and consecutive readings",()=>{
  checkLesson(deck,[
    [118,1.18],[94,0.94],[1.3,30],[0.85,15],[2.25,27],[125,1.25],[97.5,0.975],[240,2.4],[4,0.04],"Increase by 8%",
    [100.5,1.005],[62.5,0.625],[107.5,1.075],[0,0],[300,3],[92,-8],[50,-50],[101.5,1.5],[100,0],[240,140],[99.5,-0.5],[112.5,12.5],[2.5,-97.5],
    [1.4,91],[0.82,39.36],[1.125,270],[0.95,817],[0.98,735],[2.6,221],[344,24],[74.1,20.9],[5373,27],[153,81],
    [1.075,7.5],[0.78,-22],[0.85,60],[70,7],[0.8,1.25],[68.4,68.88],[504,525],25,[75,25],[175,75],[720,612],
    [1.2,20],[0.75,-25],[1.25,25],[0.9,-10],1.0125,"Interval 2","No, the third ends below 480",[10,23.75],
    [35,30],[18,1.08],[15,18],[18,16],[25,20],[24,42],[660,10],5,40,
    [91,169],[168,308],[125,25],[70,30],[1.5,480],[320,320],[165,33],
    [240,360],[15,50],[390,32.5],0.96,691.2,690,"The fixed decrease",
    [840,-12.5],[105,0.6],[48,25]
  ],[1,11,24,34,45,53,62,69,76],[1,2,4,7,10,11,14,16,18,21,23,24,26,29,31,33,34,36,38,39,40,41,45,46,48,49,52,53,56,58,59,60,62,64,66,68,69,70,72,75,76,77,78],6);
});

test("Three operations agree with splitting the amount into parts, including the boundary values",()=>{
  for(const a of [8,240,19000])for(const p of [0,.5,37.5,50,100,120,250]){
    const part=p*a/100;
    assert.deepEqual([0,1,2].map(op=>applyPercent([a,p,op]).amount),[part,a+part,a-part].map(n=>Number(n.toFixed(6))));
  }
  assert.deepEqual(compareOffers([90,-24,84,-18,0]),{A:68.4,B:68.88,gap:.48,best:"A"});
  assert.equal(compareOffers([150,-20,160,-25,1]).best,"tie");
  assert.equal(compareOffers([450,12,420,25,1]).best,"B");
});
test("Intervals keep their own references and tanks distinguish litres from percentage points",()=>{
  const points=[400,480,360,450,405];
  assert.deepEqual([1,2,3,4].map(i=>traceChanges([...points,i]).rate),[20,-25,25,-10]);
  assert.equal(traceChanges([...points,1]).total,1.25);
  assert.deepEqual(tankReadings([800,30,45]),{before:240,after:360,points:15,rate:50});
  assert.equal(tankReadings([1500,80,54]).rate,-32.5);
});
