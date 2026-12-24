import test from "node:test";
import assert from "node:assert/strict";
import {algebraChainsDeck as deck} from "../src/lib/public-s8-algebra-chains-deck";
import {checkLesson} from "./public-lesson-checks";
import {followCards,compareCards,powerCards} from "../src/lib/public-s8-algebra-chains-tools";

test("Stage 8 algebra chain investigation",()=>{
  checkLesson(deck,[
    [28,19],[-5,-8],6,-14,6,[4,5],
    [18,13],10,[-24,-32],5,"A always gives 3 more",
    [1,1],[4,10],[-3,7],[-1,-3],
    "(3, 8)|(6, −1)",[6,-1],[9,3],[2,5],[4,20],
    14,[-24,16],[-8,0]
  ],[1,7,12,16,21],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],3);
});

test("exact outputs, fixed differences and power counterexamples",()=>{
  assert.equal(followCards([-4,2,1,4]).out,"-7/4");
  assert.equal(followCards([-4,2,8,4]).out,"0");
  for(let x=-15;x<=15;++x){
    for(let k=1;k<=9;k++){
      const a=compareCards([x,k,-2,-2*k]);
      assert.ok(a.same);
      assert.equal(a.left,a.right);
      assert.equal(compareCards([x,k,-2,5]).gap,-2*k-5);
    }
    assert.equal(powerCards([x,1,2]).gap,2*x);
    assert.equal(powerCards([x,-2,3]).left===-27,x===-1);
  }
});
