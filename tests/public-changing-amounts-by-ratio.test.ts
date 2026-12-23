import test from "node:test";
import assert from "node:assert/strict";
import {ratioChangeDeck as deck} from "../src/lib/public-changing-amounts-by-ratio-deck";
import {checkLesson} from "./public-lesson-checks";
import {changeAmounts,resize,successive} from "../src/lib/public-changing-amounts-by-ratio-tools";

test("21.7 investigates original, final and difference bases and reverses successive changes",()=>{
  checkLesson(deck,[
    [4,5],[126,54],
    [175,37.5],[90,16.7],
    [252,56],[120,165],[273,189],
    [12,8],
    [300,240],
    [96,36],[17.5,10],[400,40]
  ],[1,3,5,8,9,10],[1,2,3,4,5,6,7,8,9,10,11,12],3);
});

test("all three ratio inputs recover matching values and impossible gaps are rejected",()=>{
  for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){
    const result=changeAmounts([a*12,a,b,1]);
    assert.deepEqual(result,changeAmounts([b*12,a,b,2]));
    if(a===b)assert.equal(changeAmounts([1,a,b,3]),null);
    else assert.deepEqual(result,changeAmounts([Math.abs(a-b)*12,a,b,3]));
    assert.equal(successive([72,a,b,b,a]).end,72);
    const r=resize([12,8,a,b,1]);
    assert.ok(Math.abs(r.width/r.height-1.5)<1e-9);
    assert.equal(resize([12,8,a,b,0]).similar,a===b);
  }
  assert.equal(successive([250,5,6,5,4]).end,240);
});
