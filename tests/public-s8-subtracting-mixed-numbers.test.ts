import test from "node:test";
import assert from "node:assert/strict";
import {mixedDifferencesDeck as deck} from "../src/lib/public-s8-subtracting-mixed-numbers-deck";
import {checkLesson} from "./public-lesson-checks";
import {difference,pieces} from "../src/lib/public-s8-subtracting-mixed-numbers-tools";

test("Stage 8 estimates, exchanges, mixed-number differences and inverse checks",()=>{
  checkLesson(deck,[
    4,"~6\\frac27-3\\frac57~",6,
    [5,1,3],[2,1,2],[3,1,2],[4,1,2],[2,7,12],[5,29,35],[4,1,2],[7,3,10],
    5,"Subtracting the smaller numerator from the larger without exchanging","1/6",[4,7,24],[4,5,12],"6,51/8",[11,3,10],"Less than 3",
    "1/2",3,7,"7/12",5,[4,7,12],
    [3,5,8],5,[4,1,2],[4,11,20],[3,7,18],[5,1,24],
    "Add the amount subtracted",[4,7,12],"5/2",[3,7,12],
    6,[4,1,2],7
  ],[1,4,12,20,26,32,36],[1,2,3,4,6,8,9,11,12,14,15,17,19,20,22,23,25,26,27,29,31,32,34,35,36,37,38],3);
});

test("A single exchange leaves the represented amount unchanged, including equal fractional parts",()=>{
  for(let b=2;b<=16;b++)for(let d=2;d<=16;d++){
    for(let a=0;a<b;a++)for(let c=0;c<d;c++){
      const {n,den,trade,after,right,whole}=difference([7,a,b,3,c,d]);
      assert.equal(n*b*d,(4*b*d+a*d-c*b)*den);
      assert.equal(trade,a*d<c*b?1:0);
      assert.equal(whole*den+after-right,n);
      assert.ok(after>=right&&after-right<den);
    }
  }
  assert.equal(difference([4,1,3,4,1,2]).valid,false);
  assert.equal(difference([4,5,4,2,2,3]).valid,false);
  assert.equal(pieces([9,10,15,4])[5],"11");
});
