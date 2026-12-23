import test from "node:test";
import assert from "node:assert/strict";
import {investigationDeck as deck} from "../src/lib/public-s7-investigation-deck";
import {checkLesson} from "./public-lesson-checks";
import {boundaryTest,estimateErrors,rollData,surveyCards} from "../src/lib/public-s7-investigation-tools";

test("Stage 7 trialling investigations, data types and interpreting evidence",()=>{
  checkLesson(deck,[
    "The 30 members who replied",[40,12],"Speed in metres per second","The smooth trial was faster by 0.6 m/s","Club members may have different preferences",[20,20,7],
    [4,9],[8,8],[6,7],"No, all ten could say no","More than half read for at least 20 minutes",[1.3,13],[0.3,0.9],
    "Device|Number of clips|Minutes watching",[60,50],[30,6],[60,40,20],
    1,2,3,3,1,2,1,[3,2],"Time from opening the clip to closing it","Whole points on a quiz|Number of seats occupied","On how many of the last seven days did you use a screen?",[4,3,3],
    "Describe what each score means",[12,3],[2,4],"It fits both groups","25 minutes","Most respondents said yes","Under 30 and from 30 to 60","A duration of 12.5 minutes fits neither",
    "35","Write estimates privately before revealing any",[16,4],"Random groups, same jar, different viewing times","A had the greater fraction of close guesses",[45,60,15],
    [2,3,10],[3,5],[7,3],[5,6],[1,5,1],
    "7 through 12","Agree on one rule and retain each original total",[12,7,60],"Samples can vary, so repeat and compare",[60,70,10],
    [1,2],[2,4],[11,19]
  ],[1,7,14,18,30,38,44,49,54],[1,2,4,6,8,10,13,14,15,17,18,20,22,25,28,29,30,31,33,36,37,38,40,42,43,44,46,47,48,49,51,53,54,55,56],10);
});

test("Every valid boundary assigns each observation to exactly one group",()=>{
  for(const left of [0,1])for(const right of [0,1])for(let value=0;value<=60;value++){
    const {first,second,valid}=boundaryTest([25,left,right,value]);
    assert.equal(valid,left!==right);
    assert.equal(+first + +second,value===25?left+right:1);
  }
  assert.deepEqual(estimateErrors([50,44,48,53,55]),{errors:[6,2,3,5],total:16});
  assert.deepEqual([1,2,3].map(n=>surveyCards.slice(0,10).filter(x=>x[1]===n).length),[4,3,3]);
});

test("Cumulative trial tables preserve the inclusive and strict counts",()=>{
  assert.deepEqual(rollData([20,7,0]).freq,[0,1,2,3,2,5,3,2,1,1,0]);
  for(let i=1;i<=20;i++)for(let k=2;k<=12;k++){
    const {freq,count}=rollData([i,k,0]);
    assert.equal(freq.reduce((s,n)=>s+n),i);
    assert.equal(count-rollData([i,k,1]).count,freq[k-2]);
  }
});
