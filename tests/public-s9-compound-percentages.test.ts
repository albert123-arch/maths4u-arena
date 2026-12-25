import test from "node:test";
import assert from "node:assert/strict";
import {compound9Deck as deck} from "../src/lib/public-s9-compound-percentages-deck";
import {checkLesson} from "./public-lesson-checks";
import {repeated9} from "../src/lib/public-s9-compound-percentages-tools";

test("Stage 9 compares simple and compound rates, growth, decay and time intervals",()=>{
  checkLesson(deck,[
    1.14,0.925,32,544,19,423.2,
    72,63,1389.15,216,26.85,91.03,9,
    "A loss of 15% of the current value",120,150,25,200,1.02,360,28,400,
    138,6,539.73,6,25.92,6,
    1.02,1889.57,1897.98,1902.36,1905.36,"Earlier credits themselves earn interest",15.79,
    600,[1.5,20],6
  ],[1,7,14,23,29,36],[1,2,4,6,7,8,11,12,13,14,17,18,21,22,23,24,26,28,29,30,32,33,35,36,37,38],4);
});

test("credits use the periodic rate, exact cent rounding and a first complete crossing",()=>{
  for(const [i,amount] of [1889.57,1897.98,1902.36,1905.36].entries()){
    const r=repeated9([1500,8,3,i+1,8,2,2000]);
    assert.equal(r.total,amount);
    assert.equal(r.second,1889.57);
  }
  assert.equal(repeated9([900,-12,8,1,0,0,450]).hit,6);
  assert.equal(repeated9([80,20,5,1,0,0,200]).hit,undefined);
  assert.equal(repeated9([80,20,6,1,0,0,200]).hit,6);
  assert.equal(repeated9([1,10,1,2,0,0,2]).total,1.1);
  assert.equal(repeated9([1,10,3,1,0,0,2]).total,1.33);
  assert.equal(repeated9([1,50,3,1,0,0,2]).total,3.38);
});
