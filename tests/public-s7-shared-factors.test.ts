import test from "node:test";
import assert from "node:assert/strict";
import {sharedFactorsDeck as deck} from "../src/lib/public-s7-shared-factors-deck";
import {checkLesson} from "./public-lesson-checks";
import {pairList,sharedSoFar,visibleFactors} from "../src/lib/public-s7-shared-factors-tools";

test("Stage 7 · highest common factors, complete pair lists, sharing and cancellation",()=>{
  checkLesson(deck,[
    [14,7,4],[5,6],[3,7],[15,30],
    [1,2,4,8,16],[1,3,7,21],[1,2,13,26],[1,2,3,4,6,9],[1,3,9,27],
    [1,2,4],[1,3,9],[2,4,8],[2,4,6,12],1,
    [6,3],[14,14],[16,27],[1,7],[1,1],
    [6,5,7],[12,4,5],[13,11],[6,15],[24,6],
    [8,2,3],[5,7],[3,5,8],"Divide both by 12",[3,5,2,5],
    [4,9],"No, their product would be at least 100",[5,12],3,"No such pair",[2,4,8],
    [4,24],[28,63],[2,4],
    "12|24",24,"12 and 20","LCM, 45 seconds",17,3,[18,3],
    8,[3,5],[12,7]
  ],[1,5,10,15,20,25,30,36,39,46],[1,3,5,8,9,10,12,14,15,17,19,20,22,24,25,27,28,30,31,34,36,38,39,42,45,46,47,48],8);
});

test("The two-ended list recovers every factor below 100 and only marks visible shared values",()=>{
  const numbers=Array.from({length:99},(_,i)=>i+1);
  for(const a of numbers){
    const factors=numbers.filter(n=>a%n===0);
    for(let k=1;k<=9;k++){
      const pairs=pairList(a,k);
      assert.ok(pairs.every(([x,y])=>x<=y&&x<=k&&x*y===a));
      assert.deepEqual(visibleFactors(a,k),factors.filter(n=>n<=k||a/n<=k));
    }
    for(const b of numbers)assert.deepEqual(sharedSoFar(a,b,9),factors.filter(n=>b%n===0));
  }
  assert.deepEqual(sharedSoFar(18,30,1),[1]);
  assert.deepEqual(sharedSoFar(18,30,3),[1,2,3]);
});
