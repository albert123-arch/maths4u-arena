import test from "node:test";
import assert from "node:assert/strict";
import {fractionDivisionDeck as deck} from "../src/lib/public-s7-fraction-division-deck";
import {checkLesson} from "./public-lesson-checks";
import {tiles,routes,compareOne} from "../src/lib/public-s7-fraction-division-tools";

test("Stage 7 partial groups and choosing a fraction division method",()=>{
  checkLesson(deck,[
    5,"2,1/2","3/5","2,1/3",6,
    "9,2,9/2","8/15","6/5","2,1/3","5,6,5/6","21/10",
    "7/4,21/20","7/6","3/10,4/15","3/5","25/4,3,25/12","10 ÷ 9|5/6 × 4/3|20/6 ÷ 3","4,1/8","1,28,3/2",
    "1/2,3/8","3/2,3,2","Between 1 and 2","2/3 ÷ 1/3","The quotient decreases",
    [2,1,3],"3/5 ÷ 2/5|3/4 ÷ 1/2","5/4,1,5/6","Compare counts of twenty-fourths",
    "3/4","2,2/5","32/45"
  ],[1,6,12,20,25,29],[1,2,3,4,5,6,7,8,10,11,12,13,14,16,17,19,20,21,22,23,24,25,26,27,28,29,30,31],4);
});

test("Hundred squares use the group size as the unit of the remaining part",()=>{
  assert.deepEqual(tiles([72,30]),{whole:2,remaining:12,part:"2/5",answer:"12/5"});
  for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){
    const {whole,remaining}=tiles([i,j]);
    assert.equal(whole*j+remaining,i);
    assert.ok(remaining>=0&&remaining<j);
  }
  assert.deepEqual(routes([5,6,3,4]).map(x=>x[1]),["10 ÷ 9","20/6 ÷ 3","5/6 × 4/3"]);
  assert.equal(compareOne([4,9,5,8]).sign,"<");
  assert.equal(compareOne([3,4,6,8]).sign,"=");
});
