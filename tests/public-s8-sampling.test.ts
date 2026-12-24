import test from "node:test";
import assert from "node:assert/strict";
import {sampleChoicesDeck as deck} from "../src/lib/public-s8-sampling-deck";
import {checkLesson} from "./public-lesson-checks";
import {arrivals,harbour,trialIds,words} from "../src/lib/public-s8-sampling-tools";

test("Stage 8 sampling trials, coverage and limits from non-response",()=>{
  checkLesson(deck,[
    [55,46],"A monthly visitor list with repeat entries combined",[20,30],"Systematic",25,
    [5,2],[1,20],14,"The result can change substantially with the chosen five",
    2,[20,25],40,45,"Draw 50 positions at random without replacement",
    [15,35],"Both groups contribute the same number of observations",20,
    [24,35],"Group A",60,"Use the same neutral question in both groups","People who missed the meeting have no route into the sample",[22,37],"There is insufficient evidence",4,
    [10,96],"Draw a position independently at random within each bundle",[4,6],
    14,28,99
  ],[1,6,10,15,18,26,29],[1,2,3,5,6,7,8,10,11,12,14,15,16,17,18,19,21,23,25,26,27,28,29,30,31],8);
});

test("Systematic starts partition each list, and example random draws have no repetitions",()=>{
  assert.equal(words.length,100);
  assert.equal(arrivals.length,30);
  assert.deepEqual(harbour.map(line=>line.split(" ").length),Array(10).fill(10));
  for(const [m,plan,starts,n,total,draws] of [["s8Museum",2,6,5,30,6],["s8Scripts",1,10,10,100,10],["s8Story",1,2,50,100,20]] as const){
    const trials=Array.from({length:starts},(_,i)=>trialIds(m,m==="s8Story"?[i+1,1]:[plan,i+1]));
    assert.deepEqual(trials.flat().sort((a,b)=>a-b),Array.from({length:total},(_,i)=>i+1));
    const fingerprints=new Set<string>();
    for(let i=1;i<=draws;i++){
      const list=trialIds(m,[m==="s8Story"?4:3,i]);
      assert.equal(new Set(list).size,n);
      assert.ok(list.every(k=>k>0&&k<=total));
      fingerprints.add(list.join(","));
    }
    assert.equal(fingerprints.size,draws);
  }
  assert.equal(words.filter((w,i)=>i%2===0&&w.length>=6).length,20);
  assert.equal(words.filter((w,i)=>i%2===1&&w.length>=6).length,25);
});
