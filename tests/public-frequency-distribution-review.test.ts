import test from "node:test";
import assert from "node:assert/strict";
import {distributionsReviewDeck as deck} from "../src/lib/public-frequency-distribution-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {deadline,waits} from "../src/lib/public-frequency-distribution-review-tools";

test("20.R compares areas, rises, sectors and partial intervals",()=>{
  checkLesson(deck,[
    [8,24],[2,1],[7,168],[4,20],[50,3.33],
    [18,48],[24,6],[25,52],[30,9.5],[16,12],
    [5.5,9.5],[6,3],"The two areas are equal|The two classes have equal widths",[10,30],
    [696,11.6],"The mean uses midpoint products|The median uses the level for 30 out of 60",[6,16],[5.75,16.5],[10.75,30],[12,20],
    [90,20],[40,50],
    "One person represents 4°|The class requires 80°","A 120° sector|A density of 6",[16,264],
    [20,2],"The first trial area is 108|The correct last height is 1","46 people wait below 12 minutes|26 people wait at least 12 minutes","At 24 minutes the reading is 72|The estimated 80th percentile is 24 minutes","About 20 visitors wait in [7, 14)|The estimated fraction in the window is one third",
    [20,4],[90,120],[24,20]
  ],[1,6,11,15,21,23,26,31],[1,3,4,6,8,9,10,11,13,14,15,16,18,20,21,22,23,24,25,26,27,28,30,31,32,33],5);
});

test("all three displays preserve frequencies on every interval",()=>{
  for(const [i,total] of [60,72,90].entries()){
    const {rows,below}=waits(i+1);
    assert.equal(below(30),total);
    assert.equal(rows.reduce((s,r)=>s+r.angle,0),360);
    for(const r of rows){
      assert.equal(r.f,r.d*r.width);
      assert.equal(r.f,r.end-r.start);
      assert.equal(r.f,total*r.angle/360);
      assert.equal(r.f,deadline([i+1,r.b,r.a]).count);
    }
    for(let t=0;t<=30;t+=.25){
      const area=rows.reduce((s,r)=>s+(t<=r.a?0:t>=r.b?r.f:(t-r.a)/r.width*r.f),0);
      assert.ok(Math.abs(area-below(t))<1e-8);
      assert.equal(deadline([i+1,t,t]).count,0);
    }
  }
  assert.equal(deadline([1,5.75,16.5]).count,30);
  assert.equal(deadline([2,6,16]).count,36);
  assert.equal(deadline([3,0,24]).count,72);
});
