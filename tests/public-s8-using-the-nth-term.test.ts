import test from "node:test";
import assert from "node:assert/strict";
import {nthRules8Deck as deck} from "../src/lib/public-s8-using-the-nth-term-deck";
import {checkLesson} from "./public-lesson-checks";
import {membership,termRow,commonRun} from "../src/lib/public-s8-using-the-nth-term-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 nth terms from position and membership to common values",()=>{
  checkLesson(deck,[
    "6n+4",[10,52],"5n-11",[15,21],[-3,4],[63,117],[11,23],[9,73],[-6,4],
    "5/2,7","7/3,28/3","-1/2,10",[3,5],"4,31/4","43/2,79/2",[7,11],"1,29/5","37/6,7/6",[24,25],[16,6],
    "27 − 4n",[27,-1],[-8,-32],"0,-3/2","12/5,-1/5",[7,6],[8,-6],[0,11],[10,-10],
    5,13,"Rule B",6,"2n − 9","Yes, at different positions",
    [8,26],[2,9],"No, the position is not a whole number","No, it requires position zero",7,[1,0],[2,4],
    "n+7","11n","7n-11","5n+11","(n+1)/3","(3n-2)/2","2n-1/4",
    [14,26],"3n+5",[3,39],[4,17],"6n+5","4n-20","(n+5)/2","4n+14",
    [4,2],"31-7n",5,"-4n-2","6-3n/2","(8-n)/5",22,"28n-17",
    "10-3n",13,[24,38]
  ],[1,10,21,30,36,43,50,58,66],[1,2,4,6,9,10,12,14,16,18,20,21,22,24,27,29,30,31,33,35,36,38,39,41,42,43,45,47,49,50,51,53,56,58,59,62,64,65,66,67,68],5);
});

test("Membership requires a positive integer position, including negative and zero multipliers",()=>{
  assert.equal(membership([-5,7,1,-38,9]).solution,"n = 9 · belongs");
  assert.equal(membership([8,6,1,58,6]).hit,false);
  assert.equal(membership([3,-4,1,-4,1]).hit,false);
  assert.equal(membership([-2,1,1,3,1]).hit,false);
  assert.equal(membership([0,-3,4,-3,1]).solution,"Every positive position");
  assert.equal(membership([0,-3,4,3,1]).solution,"No position");
  assert.deepEqual(termRow([3,-4,2,1]),["-1/2","1","5/2","4","11/2"]);
  assert.equal(assessExpression(deck.fullLesson[61],["(12-3n)/2"]).correct,true);
  assert.equal(assessExpression(deck.fullLesson[64],["11+28(n-1)"]).correct,true);
});
test("Swapped rules agree with direct enumeration of the first five shared values for all digit pairs",()=>{
  for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){
    const first=Array.from({length:50},(_,i)=>a*(i+1)+b),second=new Set(Array.from({length:50},(_,i)=>b*(i+1)+a));
    assert.deepEqual(commonRun(a,b).terms,first.filter(x=>second.has(x)).slice(0,5));
  }
});
