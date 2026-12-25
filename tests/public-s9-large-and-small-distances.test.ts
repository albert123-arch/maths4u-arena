import test from "node:test";
import assert from "node:assert/strict";
import {distances9Deck as deck} from "../src/lib/public-s9-large-and-small-distances-deck";
import {checkLesson} from "./public-lesson-checks";
import {lengthSteps9,lightTravel9} from "../src/lib/public-s9-large-and-small-distances-tools";

test("Track light travel and compare large and small lengths",()=>{
  checkLesson(deck,[
    "The separation of two stars",2100000,[7.2,7],10800,[1.08,9],2700000,
    [1.2,-5],8,6000,
    50,"nm",3,31536000,[9.461,12],[2.838,13],4,8,
    6.4,35000,2700,[8.4,8],4600,
    8,3.5,15,72,30000,9,
    72,[6,6],[1.6,7]
  ],[1,7,10,18,23,29],[1,2,3,5,6,7,8,9,10,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],6);
});

test("Every metric conversion preserves the length in metres. Return journeys halve the separation",()=>{
  const exponents=[-9,-6,-3,0,3,6,9,12];
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)for(const n of [-6,0,6]){
    const r=lengthSteps9([3.25,n,i+1,j+1]);
    assert.equal(r.power,n+exponents[i]-exponents[j]);
    assert.ok(Math.abs(Number(r.ordinary)/(3.25*10**r.power)-1)<1e-10);
  }
  for(const [i,t] of [1,60,3600,86400,365*86400].entries())for(const n of [1,7,100]){
    assert.equal(lightTravel9([n,i+1,0]).km,String(300000*t*n));
    assert.equal(lightTravel9([n,i+1,1]).km,String(150000*t*n));
  }
});
