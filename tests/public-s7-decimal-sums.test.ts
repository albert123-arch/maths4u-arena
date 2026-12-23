import test from "node:test";
import assert from "node:assert/strict";
import {decimalSumsDeck as deck} from "../src/lib/public-s7-decimal-sums-deck";
import {checkLesson} from "./public-lesson-checks";
import {adjust,decimalJourney,sumGap} from "../src/lib/public-s7-decimal-sums-tools";

test("Stage 7 · signed decimal sums and compensation in hundredths",()=>{
  checkLesson(deck,[
    "8.71 + 4 − 0.01",[17.63,18.03],[15.37,15.35],[6.24,6.27],
    17.4,10.83,5.26,4.018,20.87,100.21,
    7.76,4.345,16.15,7.993,0.033,-1.88,
    38.4,20.41,16.13,24.14,-0.64,20,22.76,
    8.026,0.032,3.125,0.67,6.76,1,-4.77,
    "Write 7.4 as 7.40","5.22 + 3.80 = 9.02","17",2.125,14.38,3.675,-1.517,
    [6.25,0.65],[31.67,1.83],[4.2,5.6],[9.05,1.65],
    1.45,-4.45,-4.44,2.25,
    -7.38,3.894,-6.929,2.593,3.18,"The rightward move is shorter than 7.2",
    8.65,4.044,1.15
  ],[1,5,11,17,24,31,38,42,46,52],[1,2,4,5,8,10,11,14,16,17,19,21,23,24,27,30,31,32,34,37,38,40,42,44,45,46,49,51,52,53,54],4);
});

test("A mental correction undoes the rounding in either direction",()=>{
  for(const start of [-9999,-275,0,346,9999])for(let b=-9999;b<=9999;b+=17)for(const sub of [0,1]){
    const v=[start,b,sub],m=adjust(v),j=decimalJourney(v);
    const expected=sub?start-b:start+b;
    assert.equal(m.landing+m.repair,expected);
    assert.equal(m.step%100===0,true);
    assert.ok(Math.abs(m.repair)<=50);
    assert.equal(j.finish,expected);
    assert.equal(j.cross,Math.min(start,expected)<0&&Math.max(start,expected)>0);
    assert.equal(Math.sign(j.axis(expected)-j.axis(start)),Math.sign(expected-start));
    assert.equal(adjust([start,-b,1-sub]).finish,expected);
  }
  assert.equal(decimalJourney([0,0,1]).axis(0),195);
});
test("Two pieces are recoverable from the sum and positive gap",()=>{
  for(const [a,b] of [[0,0],[460,25],[135,135],[9999,0],[420,560]]){
    const {sum,difference,scale}=sumGap([a,b]);
    assert.equal((sum-difference)/2,Math.min(a,b));
    assert.equal((sum+difference)/2,Math.max(a,b));
    assert.ok(Number.isFinite(scale));
  }
});
