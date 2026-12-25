import test from "node:test";
import assert from "node:assert/strict";
import {sumPaths9Deck as deck} from "../src/lib/public-s9-addition-and-subtraction-deck";
import {checkLesson} from "./public-lesson-checks";
import {paths9} from "../src/lib/public-s9-addition-and-subtraction-tools";

test("track two ways of grouping addition and subtraction",()=>{
  checkLesson(deck,[
    2,"55/24","The expression without brackets","19/24","3/2","Only the grouped result",
    "43/10",[4,3,10],"41/12",[3,5,12],"73/24",[3,1,24],"91/30",[3,1,30],"95/24",[3,23,24],"21/8",[2,5,8],
    "61/24","65/24","397/120",192,
    4,"79/24","7/10"
  ],[1,7,19,23],[1,2,3,4,5,6,7,8,9,10,12,14,15,17,19,20,21,22,23,24,25],3);
});

test("The paths have gap twice the last term even across zero",()=>{
  for(let f=1;f<=30;f++)for(let e=0;e<=24;e++){
    const {long,short,mid,den}=paths9([13,6,13,8,e,f]);
    assert.equal((long-short)*f,2*e*den);
    assert.equal(long+short,2*mid);
    assert.equal(mid*24,13*den);
  }
});
