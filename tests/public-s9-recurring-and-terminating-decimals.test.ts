import test from "node:test";
import assert from "node:assert/strict";
import {termination9Deck as deck} from "../src/lib/public-s9-recurring-and-terminating-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {fractionRun9} from "../src/lib/public-s9-recurring-and-terminating-decimals-tools";

test("identify recurring parts and test terminating decimal claims",()=>{
  checkLesson(deck,[
    2,3,"3/11",4,4,3,"A non-zero remainder has returned",[1,2],"Terminating","Recurring",16,
    "Terminating","Recurring",40,0.325,5,3,"1.2 followed by recurring 3",
    "1/25","The denominator is a power of 5","1/14",1,9,"Recurring","3 and 5",2,"40",19,7,"No, a factor 3 remains",5,"No power of ten is divisible by 7",
    5,2,21
  ],[1,12,19,33],[1,2,3,4,6,8,10,12,13,14,15,17,19,20,23,24,27,28,31,32,33,34,35],5);
});

test("Twelve-fraction windows agree with division until zero or a repeated remainder",()=>{
  for(let d=1;d<=250;d++)for(const byDen of [0,1]){
    const {row,count}=fractionRun9([6,d,byDen,1]);
    let hits=0;
    for(const f of row){
      let r=f.a%f.b;
      const seen=new Set<number>();
      while(r&&!seen.has(r)){seen.add(r);r=10*r%f.b}
      assert.equal(f.ends,r===0);
      if(!r){assert.equal(f.places,seen.size);hits++}
    }
    assert.equal(count,hits);
  }
});
