import test from "node:test";
import assert from "node:assert/strict";
import {ratioReviewDeck as deck} from "../src/lib/public-ratio-rate-and-proportion-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {ramp,stages} from "../src/lib/public-kinematic-graphs-tools";

test("21.R reviews ratios, conversions, work, train motion and two-car comparisons",()=>{
  checkLesson(deck,[
    [5,3],[16,52],[3.6,6.8],[3.75,24],[1.75,72],
    [8,5],[2,78],[7,13],
    [2.75,55],[490,18],[60,7.5],[3.5,18],
    [360,60],[35,28],[60,96],
    [50,50000],[16,45],[1,2],[-2,49],
    [16,4],[5,135],[7.5,36],[216,81],[60,24],
    [240,320,400],[56,72],[26,128],[150,180],[9,13],[72,108,90],[2,7],
    [105,24],[0.8,-1.2],[360,240],[1800,2400],[125,19.2],[2760,19.7],[2,5],
    [12,108],[288,4.5],
    "Both travel 180 m|B has the greater final speed",[15,63],[27,0],
    [108,162,270],[780,13],[40,54]
  ],[1,6,9,13,16,20,25,32,39,41,44],[1,2,3,5,6,7,8,9,11,12,13,14,15,16,18,19,20,21,22,24,25,27,29,31,32,34,36,37,39,40,41,42,43,44,45,46],17);
});

test("train areas give the full distance and the two cars meet at the predicted time",()=>{
  const r=stages([24,30,75,20]);
  assert.deepEqual(r.areas,[360,1800,240]);
  assert.deepEqual(r.times,[0,30,105,125]);
  const a=ramp([15,15,12,0]),b=ramp([6,24,12,0]);
  assert.equal(a.distance,b.distance);
  for(let t=0;t<=12;t+=.25){
    const delta=a.at(t).distance-b.at(t).distance;
    assert.equal(delta,27-0.75*(t-6)**2);
    assert.ok(delta<=27&&delta>=0);
  }
});
