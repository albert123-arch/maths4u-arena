import test from "node:test";
import assert from "node:assert/strict";
import {usingStats8Deck as deck} from "../src/lib/public-s8-using-statistics-deck";
import {checkLesson} from "./public-lesson-checks";
import {statsPair8,weightedData8} from "../src/lib/public-s8-using-statistics-tools";

test("Stage 8 compares centre, variation, weighted means and sample evidence",()=>{
  checkLesson(deck,[
    "Range",[10,10],9.5,0.5,"Team A",[5,14],
    72,12,9.5,"Mean|Range","Median",
    [4,6,7],5,[6,5.5],6,"Mean|Range",10,
    27,2.7,3,3,0.3,[37,12],
    [4,7],[4,6.5],0,"Queue A","No",
    6,"1/6",6.6,30,5,25,7,"All twenty","No",
    "No","No",80,30,"No",
    3.2,12,2.5
  ],[1,7,12,18,24,29,38,43],[1,2,6,9,10,11,12,14,17,19,21,23,24,26,27,29,32,34,37,40,41,43,44,45],5);
});

test("one changed extreme affects the sum and range and each frequency counts separately",()=>{
  for(let i=1;i<=6;i++){
    const [a,b]=statsPair8([i,i,12]);
    assert.equal(b.total-a.total,12);
    assert.equal(b.range-a.range,12);
    assert.equal(a.median,b.median);
    assert.equal(a.ordered.length,b.ordered.length);
  }
  for(const f of [[2,2,4,1,1],[1,0,0,0,0],[1,2,3,2,2],[10,10,10,10,10]]){
    const p=weightedData8(f);
    assert.equal(p.count,f.reduce((a,b)=>a+b));
    assert.equal(p.total,f.reduce((s,n,i)=>s+n*(i+1),0));
    assert.equal(p.mean,p.total/p.count);
  }
});
