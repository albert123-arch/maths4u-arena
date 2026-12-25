import test from "node:test";
import assert from "node:assert/strict";
import {exclusive9Deck as deck} from "../src/lib/public-s9-mutually-exclusive-events-deck";
import {checkLesson} from "./public-lesson-checks";
import {bands9,compatible9,partition9} from "../src/lib/public-s9-mutually-exclusive-events-tools";

test("Disjoint, overlapping and exhaustive events with exact and rounded probabilities",()=>{
  checkLesson(deck,[
    0.09,0.55,"Two heads|Two tails","2/3",0.35,"2/3","1/4","3/4",5,
    5,"4,9/10",0.33,300,0.36,0.2,0.56,[0.18,0.46],
    "At least one club or no club","2/15","5/8","19/40","8/25",0.66,
    "2/3",[2,74],[9,6,5],9,[75,76],1.1,
    [0.21,0.79],"17/25",10
  ],[1,10,18,24,30],[1,3,4,6,7,9,10,11,13,15,17,18,20,22,23,24,26,27,29,30,31,32],6);
});

test("Shares balance, prime counts are conditional on the sample and decimal ties round up",()=>{
  assert.equal(partition9([18,0,0,1]).missing,0);
  assert.equal(partition9([17,0,0,2]).missing,0);
  assert.equal(partition9([42,37,26,0]).missing,-5);
  assert.deepEqual(bands9([24,0,2]).exact,["1/3","1/3","1/3"]);
  assert.deepEqual(bands9([24,1,2]).counts,[9,6,5]);
  assert.deepEqual(bands9([24,1,2]).rounded,["0.38","0.25","0.21"]);
  assert.equal(bands9([24,2,1]).sum,"1.1");
  assert.deepEqual(compatible9(200,38),[75,76]);
  assert.deepEqual(compatible9(7,50),[]);
  for(let n=1;n<=250;n++){
    let total=0;
    for(let p=0;p<=100;p++)total+=compatible9(n,p).length;
    assert.equal(total,n+1);
  }
});
