import test from "node:test";
import assert from "node:assert/strict";
import {openIntervalsDeck as deck} from "../src/lib/public-s7-open-intervals-deck";
import {checkLesson} from "./public-lesson-checks";
import {firstBeyond,rayTrial} from "../src/lib/public-s7-open-intervals-tools";

test("Stage 7 · read open intervals and find nearby integers",()=>{
  checkLesson(deck,[
    "x > 6","−4|−2.5","No, 9 is equal to the boundary",[1,2],2,"4.25",[2,7],3,
    "Open at 8, arrow left","Open at -5, arrow right","Open at -3, arrow left","Open at 1.5, arrow right",
    "x > 2","x < -4","x > -3","x < 2.5",
    "5 > x|x is below 5","−5","0","Only the labelled ticks",
    "x < 0","x > -1.5","x < 10","x > 6","x > −0.5|x < 2",
    8,"4 is the first integer, but 3.5 also works",11,-7,-5,-1,0,
    3,8,-2,-8,0,0,-11,
    "There is a least integer but no greatest","The three nearest integers only",[-1,0,1],[-2,-3,-4],[0,-1,-2],[-5,-4,-3],[6,5,4],[5,6,7],
    "x > −8","x < 4|x < 3.5","x = −4","x < 6, hollow at 6, left",
    "x < -6",7,"Equation only"
  ],[1,9,13,17,21,26,33,40,48,52],[1,2,4,6,8,9,10,12,13,15,16,17,19,20,21,22,25,26,27,29,32,33,35,36,39,40,42,44,46,48,49,51,52,53,54],3);
});

test("An open endpoint is never accepted and scale does not move the boundary",()=>{
  for(let b=-12;b<=12;b+=.5)for(const d of [0,1]){
    for(let x=-16;x<=16;x+=.5){
      const trial=rayTrial([b,d,x,1]);
      assert.equal(trial.inside,(x-b)*(2*d-1)>0);
      assert.equal(trial.equal,x===b);
      assert.deepEqual(rayTrial([b,d,x,2]),trial);
      assert.ok(!(trial.inside&&trial.equal));
    }
    const integers=Array.from({length:33},(_,i)=>i-16)
      .filter(x=>d?x>b:x<b).sort((p,q)=>Math.abs(p-b)-Math.abs(q-b));
    assert.deepEqual(firstBeyond([b,d]),integers.slice(0,3));
  }
});
