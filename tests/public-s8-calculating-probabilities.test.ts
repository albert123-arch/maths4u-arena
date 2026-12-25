import test from "node:test";
import assert from "node:assert/strict";
import {calculateProbabilities8Deck as deck} from "../src/lib/public-s8-calculating-probabilities-deck";
import {checkLesson} from "./public-lesson-checks";
import {scores8,sums8,coinDie8,flips8,draws8} from "../src/lib/public-s8-calculating-probabilities-tools";

test("Stage 8 ordered pairs, complementary events and equally likely draws",()=>{
  checkLesson(deck,[
    "3/8","1/2","1/3","White and non-white",1,"1/3,1/6","5/12","Equal chances","1/5,2/5","1/5",
    0.17,0.993,"4/11","Draw or loss",0.73,0.06,"1/2",
    12,"1/12","2/9","1/9","1/4","1/5","4/5","2/5","1/4","3/4",8,"At least 5","1/3,5/12","Below 3 and at least 3","No, they overlap","1/3","2/3","1/3",
    36,"2,1/36",[12,1],"1/12","1/9","1/6","Totals use different numbers of pairs","1/6","1/6","4/9","5/9","1/2","1/6","5/18","Equal","2/3","9",11,"5/36","11/36",
    12,"1/12","1/6","1/4","1/6","1/4","1/3","3/4","H2","7/12","5/12",3,
    12,"1/12","1/4,1/4","1/4","1/3",6,2,"1/6",0,"2/3","1/4",8,"Addition","(2, 2)","5/12","3/4",4,
    8,"1/8","1/8","3/8","3/8","1/2","7/8","TTH","1/2","1/4","Ordered sequences",[16,8],"3/8","5/16",[1,6],
    [4,3],12,"1/4","1/2","1/3","1/3","1/2",24,"1/2","1/6","1/6","3/4","1/2","0,1/3","4,1/12",
    0.015,"1/5","15/16"
  ],[1,11,18,36,56,68,85,100,115],[1,7,10,11,14,17,18,20,23,32,36,39,42,50,54,56,59,63,68,74,77,85,88,92,99,100,104,113,115,116,117],7);
});

test("the sum bar heights match exhaustive enumeration for every pair of wheel sizes",()=>{
  for(let a=2;a<=6;a++)for(let b=2;b<=6;b++){
    let total=0;
    for(let sum=2;sum<=12;sum++){
      const data=scores8([a,b,0,sum,0]);
      assert.equal(sums8([a,b,sum]).ways,data.hits);
      total+=data.hits;
    }
    assert.equal(total,a*b);
  }
  assert.equal(scores8([6,6,3,6,0]).hits,11);
  assert.equal(coinDie8([1,4,2]).hits,0);
  assert.equal(coinDie8([0,1,6]).hits,12);
});
test("trees retain order and digit cards cannot be repeated",()=>{
  for(const n of [2,3,4]){
    assert.equal(flips8([n,1,4]).hits,2);
    let all=0;
    for(let i=0;i<=n;i++)all+=flips8([n,i,0]).hits;
    assert.equal(all,2**n);
  }
  for(const n of [2,3]){
    const {draws}=draws8([n,4,300]);
    assert.equal(new Set(draws.map(t=>t.word)).size,n===2?12:24);
    for(const t of draws){
      assert.equal(new Set(t.word).size,n);
      assert.equal(t.hit,Number(t.word)%4===0);
    }
  }
});
