import test from "node:test";
import assert from "node:assert/strict";
import {experimentalProb8Deck as deck} from "../src/lib/public-s8-experimental-and-theoretical-probabilities-deck";
import {checkLesson} from "./public-lesson-checks";
import {trialRun8,digitCounts8,poolRuns8,observed8} from "../src/lib/public-s8-experimental-and-theoretical-probabilities-tools";

test("Stage 8 predictions, sample size, pooled records and repeatable trials",()=>{
  checkLesson(deck,[
    "3/8","9/20",[15,3],"33/50","1/2,23/40",12,"32/60",30,"0,1/6",
    0.7,0.8,"9/10",[0.2,0.3],"Doubling the sample always reduces the gap","17/40",3.2,"Run 2",0.021,"B","13/51",1,
    "1/4,3/20","7/40","It gives equal weight to unequal samples","8,1/5","20,1/60","Roll the same die 600 more times and log every face","No, check the other faces too","No, the events differ",[480,80],
    3,"3/10",[3,6],[6,4],"These 60 positions have unequal digit counts",
    "At least one score is even","7/8",175,[0.88,0.005],"This run has rate 1, but an odd product is possible",0.1,0.008,
    "1/5,4/25","7/20","Fix sizes in advance and keep all runs"
  ],[1,10,22,31,36,43],[1,3,5,7,9,10,12,14,17,19,21,22,24,25,27,29,30,31,33,34,35,36,37,39,40,41,42,43,44,45],4);
});

test("sample extensions keep their prefix and every scripted comparison can be reproduced",()=>{
  const series=(event:number,run:number,lengths:number[])=>lengths.map(n=>trialRun8([event,n,run]).count);
  assert.deepEqual(series(0,1,[10,20,200,1000]),[7,16,115,532]);
  assert.deepEqual(series(0,2,[200,1000]),[101,511]);
  assert.equal(trialRun8([1,10,2]).count,0);
  assert.deepEqual(series(3,1,[20,200,1000]),[16,176,872]);
  assert.deepEqual(series(3,2,[20,1000]),[15,872]);
  assert.deepEqual(series(3,3,[20,1000]),[17,864]);
  assert.deepEqual(series(3,4,[20]),[20]);
  for(let event=0;event<4;event++){
    const long=trialRun8([event,1000,10]);
    assert.deepEqual(long.hits.slice(0,50),trialRun8([event,50,10]).hits);
    assert.ok(long.hits.every((x,i)=>[0,1].includes(x-(long.hits[i-1]??0))));
  }
});
test("pooling weights individual trials and the decimal prefix omits the integer part",()=>{
  assert.equal(poolRuns8([5,15,9,51]).combined,7/40);
  assert.equal(observed8([22,98,1,5]).gap,"1/60");
  assert.deepEqual(digitCounts8(60),[3,5,6,8,7,6,4,5,6,10]);
  for(let n=1;n<=60;n++)assert.equal(digitCounts8(n).reduce((a,b)=>a+b,0),n);
});
