import test from "node:test";
import assert from "node:assert/strict";
import {workingRatioDeck as deck} from "../src/lib/public-working-with-ratio-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareProducts,divideTotal,reduceParts} from "../src/lib/public-working-with-ratio-tools";

test("21.1 keeps order, matching units and the same factor throughout equivalent ratios",()=>{
  checkLesson(deck,[
    [12,200],
    [3,5],[7,63],[4,11],
    [15,35],[7.5,105],[24,60],
    [7,12],[3,8],[3,2],[2,5],[2,3],[3,4],[5,4],[1,2],[49,70],[3,5],
    [2,3],[4,3],[3,5],[2,3],[7,9],[5,8],[17,28],[2,3],
    [5,3],[4,3],[3,4],[1,1],
    [3,7],[1,4],[8,3],[4,7],[3,2],[5,4],[9,10],[2,3],[2,1],[20,9],
    [3,5],[5,8],[3,5],[5,8],[3,2],[1,3],[2,5],[7,9],[4,5],[8,5],[5,2],
    [3,5],[5,35],[6,54],[8,88],[4,52],[7,84],[9,72],[3,45],[2,28],
    [0.5,13],[0.25,9],[0.75,9],[0.5,8.5],[1.5,13.5],[2.5,15],[6,24],[4,5],[8,18],[1.25,10],
    [204,198],[312,39],[35,3],[42,96],[40,6],
    [8,62.5],[490,630],[120,70],[90,50],[110,55],
    [24,8],[9,25],[7,5],[11,12],
    [90,300],[120,30],[63,45],[72,48],[67.5,112.5],[96,216],[42,14],
    [24,60],[60,96],[175,200],[54,90],[25,50],[60,45],[300,250],[23.625,39.375],
    [24,36,60],[35,105,175],[60,24,12],[180,420,240],[72,72,126],[55,88,22],[50,125,175],[7.5,15,22.5],
    [45,117],[20,65],[88,110],[72,96],
    [35,20],[24,960],[48,84],
    "The perimeter doubles|The area is four times the original","Surface area 1 : 4|Volume 1 : 8",[9,27],
    [2,3],[7,98],[42,63,147]
  ],[1,2,5,8,18,26,30,40,51,60,70,75,80,84,91,99,107,111,114,117],[1,4,6,8,15,23,27,35,38,40,49,53,61,66,71,74,78,80,90,95,99,107,111,113,114,115,117,118,119],7);
});

test("reduction preserves order, cross products and coprimality",()=>{
  for(let a=1;a<=130;a++)for(let b=1;b<=130;b++){
    const {left,right,factor}=reduceParts(a,b);
    assert.equal(left*factor,a);
    assert.equal(right*factor,b);
    assert.ok(compareProducts([a,b,left,right]).equal);
    assert.ok(!compareProducts([a,b,left,right+0.25]).equal);
    for(let n=2;n<=Math.min(left,right);n++)assert.ok(left%n!==0||right%n!==0);
  }
  assert.deepEqual(reduceParts(1600,640),{left:5,right:2,factor:320});
});
test("splitting a total preserves every proportion, including a zero third term",()=>{
  for(const total of [1,63,100,252,5000])for(let c=0;c<=24;c++){
    const {amounts}=divideTotal([total,7,4,c]);
    assert.equal(amounts.length,c?3:2);
    assert.ok(Math.abs(amounts.reduce((s,x)=>s+x,0)-total)<1e-9);
    assert.ok(Math.abs(amounts[0]*4-amounts[1]*7)<1e-9);
    if(c)assert.ok(Math.abs(amounts[2]*4-amounts[1]*c)<1e-9);
  }
});
