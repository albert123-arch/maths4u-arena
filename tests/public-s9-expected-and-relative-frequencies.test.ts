import test from "node:test";
import assert from "node:assert/strict";
import {trials9Deck as deck} from "../src/lib/public-s9-expected-and-relative-frequencies-deck";
import {checkLesson} from "./public-lesson-checks";
import {expectedTally9,trialHistory9} from "../src/lib/public-s9-expected-and-relative-frequencies-tools";

test("Stage 9 compares expected and relative frequencies in reproducible trials",()=>{
  checkLesson(deck,[
    2,1,2,0.35,34,11.25,0.3,7,"8 out of 60","An exact match becomes a miss",
    0.35,63,0.03,29,"Use a fixed drop height and record all 100 drops",3,
    9,"Yes, five cells plus four",4,"1/4",30,4,"140 in 600",
    "Intersection of the perpendicular bisectors",120,60,30,3,"4/15",10,"It falls to 25/101",2,0.3,
    14.4,16,75,"7/15",20,0.07,
    30,70,"The longer run is closer to half"
  ],[1,11,17,24,34,40],[1,3,6,8,10,11,13,14,16,17,19,21,22,23,24,26,27,29,31,33,34,35,37,39,40,41,42],2);
});

test("a longer run keeps earlier rolls, relative frequencies use the current trial and the two dice have 36 ordered pairs",()=>{
  for(const mode of [1,2,3,4]){
    const run=(n:number)=>trialHistory9([n,1,mode,5,6]);
    const full=run(600);
    assert.deepEqual(full.path.slice(0,60),run(60).path);
    let count=0;
    for(const [i,x]of full.path.entries()){
      if(mode===1?[5,6].includes(x.a+x.b):x.a===1)count++;
      assert.equal(x.hits,count);
      assert.equal(x.f,count/(i+1));
    }
    assert.equal(full.p,[0,1/4,1/3,1/2,1/6][mode]);
    assert.equal(count,[0,159,191,284,97][mode]);
  }
  for(let lo=2;lo<=12;lo++)for(let hi=lo;hi<=12;hi++){
    const sum=Array.from({length:hi-lo+1},(_,i)=>6-Math.abs(7-lo-i)).reduce((a,b)=>a+b);
    assert.equal(trialHistory9([12,3,1,hi,lo]).p,sum/36);
  }
  assert.equal(expectedTally9([45,8,25,14]).mean,14.4);
  assert.match(expectedTally9([25,2,1,14]).report,/Impossible/);
  assert.match(expectedTally9([25,1,2,26]).report,/Impossible/);
});
