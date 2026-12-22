import test from "node:test";
import assert from "node:assert/strict";
import {structuredReviewDeck as deck} from "../src/lib/public-units-structured-deck";
import {checkLesson} from "./public-lesson-checks";

import {draws,pulses} from "../src/lib/public-structured-tools";
test("Connect physical constraints, two draws, repeated signals and category totals",()=>{
  checkLesson(deck,[
    "~x^2-25~|~(x-5)(x+5)~",[8,18],12,48,5,
    "9/25",20,"3/10","3/5","Without replacement",
    2,4,0,
    480,392,296,8,6,
    [24,360],150,408,28,
    12,8,[20,32],7,"They never coincide",
    "~x^2-9~",1232,126,17,
    [18,13],40,8,"31/48","A only|B only|Neither",
    6,[150,120,90],[120,150],90,
    13,"2/5",15
  ],[1,6,11,14,19,23,28,32,37,41],[1,3,6,8,11,13,14,16,19,21,23,24,27,28,31,32,34,36,39,41,42,43],11);
});
test("Ordered pairs respect the sampling rule and the selected event",()=>{
  for(let r=1;r<=5;r++)for(let b=1;b<=5;b++)for(const back of [0,1]){
    const red=r*(r+back-1),blue=b*(b+back-1),total=(r+b)*(r+b+back-1);
    for(const [i,target] of [red,r*b,2*r*b,red+blue,total-red,blue].entries()){
      const data=draws([r,b,back,i+1]);
      assert.equal(data.total,total);
      assert.equal(data.hits,target);
    }
  }
});
test("First meeting and period are different questions",()=>{
  for(let a=2;a<=10;a++)for(let b=2;b<=10;b++)for(let start=0;start<10;start++){
    const matches=[];
    for(let t=start;t<=start+2*a*b;t+=b)if(t%a===0)matches.push(t);
    const {first,period}=pulses([a,b,start]);
    assert.equal(first,matches[0]);
    if(matches.length)assert.equal(period,matches[1]-matches[0]);
  }
});
