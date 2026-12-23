import test from "node:test";
import assert from "node:assert/strict";
import {mixedSumsDeck as deck} from "../src/lib/public-s7-mixed-sums-deck";
import {checkLesson} from "./public-lesson-checks";
import {boundLabels,mixedTrade,walkTotal,wallFit} from "../src/lib/public-s7-mixed-sums-tools";

test("Stage 7 mixed sums, exchange, perimeter, fit and open bounds",()=>{
  checkLesson(deck,[
    [5,3,5],[4,1,2],6,[3,7,12],[6,7,12],[8,1,4],
    [4,1,6],[6,1,10],[5,1,4],"33/8,3/8","11/2,1/4",
    [6,1,3],[2,5,6],[8,5,24],[6,5,12],
    [3,4,5],[4,1,5],[4,5],[7,1,3],[1,5,12],
    [1,3],"The other two together exceed 2","1 1/8, 1 1/8, 2 3/4",[2,9,10],[11,1,4],"No, smaller positive parts bring it closer to 3",
    [4,1,4],"1/8","1/20"
  ],[1,7,12,16,21,27],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29],5);
});

test("Exchange matches addition using improper fractions",()=>{
  for(let c=2;c<=12;c++)for(let f=2;f<=12;f++){
    for(let b=1;b<c;b++)for(let e=1;e<f;e++){
      const {total,unit,carry,rest}=mixedTrade([2,b,c,3,e,f]);
      assert.equal(total*c*f,((2*c+b)*f+(3*f+e)*c)*unit);
      assert.equal(total,(5+carry)*unit+rest);
      assert.ok(rest>=0&&rest<unit);
    }
  }
  assert.equal(mixedTrade([1,3,2,1,1,3]).proper,false);
  assert.equal(wallFit([21,23,42]),"1/4 m too long");
  assert.equal(wallFit([14,18,32]),"Exact fit");
  assert.equal(walkTotal([20,23,0]),"8 1/4");
  assert.deepEqual(boundLabels(100),{small:"1 1/100",large:"2 49/50"});
});
