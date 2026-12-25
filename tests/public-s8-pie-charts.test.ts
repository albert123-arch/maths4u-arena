import test from "node:test";
import assert from "node:assert/strict";
import {pieCharts8Deck as deck} from "../src/lib/public-s8-pie-charts-deck";
import {checkLesson} from "./public-lesson-checks";
import {undoSector8,comparePies8} from "../src/lib/public-s8-pie-charts-tools";

test("Stage 8 compares sector proportions and reconstructs counts",()=>{
  checkLesson(deck,[
    24,15,120,[180,60],0,
    [36,60],180,144,"East","West",24,"3/16",67.5,
    "Poetry",25,120,"The first share is larger","No",
    70,21,35,84,"No",
    96,24,90,28,80,
    60,"Monday",25
  ],[1,6,14,19,24,29],[1,2,3,5,6,8,9,11,12,13,14,16,17,18,19,21,22,23,24,26,27,28,29,30,31],3);
});

test("exact shares use both denominators and invalid count combinations are flagged",()=>{
  const p=comparePies8([12,8,4,14,16,12,0,0]);
  assert.equal(p.largerShare,"left");
  assert.equal(p.largerCount,"right");
  for(let i=0;i<3;i++){
    const q=comparePies8([7,0,9,14,0,18,i,0]);
    assert.equal(q.largerShare,"equal");
    assert.equal(q.left.sector,q.right.sector);
  }
  assert.equal(undoSector8([7,100,360]).valid,false);
  assert.deepEqual(undoSector8([32,144,126]),{total:80,count:28,rest:48,valid:true});
  assert.equal(undoSector8([16,360,0]).count,0);
});
