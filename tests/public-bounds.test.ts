import test from "node:test";
import assert from "node:assert/strict";
import {boundsDeck as deck} from "../src/lib/public-bounds-deck";
import {checkLesson} from "./public-lesson-checks";

import {band,extremes,reliable,steps,testFit,whole} from "../src/lib/public-bounds-tools";
test("Half-open intervals, independent limits and reliable digits",()=>{
  checkLesson(deck,[
    7.5,23.5,[45.5,46.5],[51.5,52.5],"14.5|15|15.49","64.5 is the upper bound but cannot be the speed",
    [2.65,2.75],[8.425,8.435],[0.1265,0.1275],[6.295,6.305],10,"12.85",
    [4450,4550],[27550,27650],[0.0835,0.0845],[0.006195,0.006205],0.05,"The unit of rounding is needed",
    [37,39],[242.5,247.5],[670,690],[7.25,7.75],"1225|1269",500,
    [615,624],[83,87],100,"63|64",249,[475,474],
    [12.4,0.1],"5 mm","6.15 ≤ x < 6.25","4.15|4.21",2.725,[179.5,180.5],
    [24,26],[82.5,83.5],"15.5 − 9.5","17 < D < 19",[-4,-2],0,
    [33.75,46.75],"9.5 × 3.5","23/9","25/7","9/11,11/9",[26,30],
    [46,50],96.25,120.25,[72.25,90.25],46.875,[58,62],
    "Always fits","May fit but not guaranteed","Never fits",2,34,"One trip is guaranteed to suffice",
    "161/3","13/3","23/17,5/3","17/120","Yes, for example 24 divided by 4.6",
    6,[5.8,6.2],8.4,"8.4|8.5","12.5 to one decimal place",
    [70,72],86.5,[4.5,5.5],[307.5,312.5],"No, it could round to 9 cm",
    [1.2495,1.2505],"57/11",3.2
  ],[1,7,13,19,25,31,37,43,49,55,61,66,71,76],[1,5,10,16,22,25,28,31,34,37,40,43,45,51,55,56,63,65,68,70,71,74,76,77,78],6);
  assert.deepEqual(extremes([12,4,4]),{lo:"23/9",hi:"25/7",closed:false,down:true});
  assert.deepEqual(extremes([8,11,2]),{lo:"-4",hi:"-2",closed:false,down:true});
  assert.deepEqual(extremes([8,5,3]),{lo:"33.75",hi:"46.75",closed:true,down:false});
  assert.equal(testFit([23,24,1]).verdict,"Always fits");
  assert.equal(testFit([24,23,1]).verdict,"Never fits");
  assert.equal(testFit([23,23,1]).verdict,"May fit");
});
test("Half steps and whole counts retain their true inclusion rules",()=>{
  for(const [i,u] of steps.entries())for(const n of [1,13,9999]){
    const left=band([n,i+1,-5]),right=band([n,i+1,5]);
    assert.ok(left.inside&&!right.inside);
    assert.equal(left.trial,left.lo);
    assert.equal(right.trial,right.hi);
    assert.ok(Math.abs(left.hi-left.lo-u)<1e-8);
  }
  for(let i=1;i<=6;i++){
    const {centre,unit,min,max}=whole([17,i]);
    assert.equal(max-min+1,unit);
    for(let v=min-1;v<=max+1;v++)assert.equal(Math.round(v/unit)*unit===centre,v>=min&&v<=max);
  }
});
test("An excluded upper threshold cannot change the reported result",()=>{
  for(const dp of [0,1])for(let c=100;c<210;c++)for(let h=1;h<=50;h++){
    const {first,last,step}=reliable([c,h,dp]);
    assert.equal(first,Math.round((c-h)/step)*step);
    assert.equal(last,Math.round((c+h-.01)/step)*step);
  }
});
