import test from "node:test";
import assert from "node:assert/strict";
import {inverse9Deck as deck} from "../src/lib/public-s9-multiplication-and-division-deck";
import {checkLesson} from "./public-lesson-checks";
import {sumPower9,roverGap9,parcel9} from "../src/lib/public-s9-multiplication-and-division-tools";

test("use reciprocals and compare powers, moving positions and pack sizes",()=>{
  checkLesson(deck,[
    "Greater","3/8","10/9","8/9",3,"9/25","The two factors multiply to 1","5/6",
    8,"15/2","2/3","27/8","It is a term of a sum and does not divide the whole numerator",12,7,"1/5","5/6","15/8","3/4","25/36","1/2",
    4.25,2.75,0.9,8,1.2,11,2,
    1.3225,2.5,0.3,19.6,18.9,23,500,"1.2 × 0.3",2.5,
    "5/6",0.52,24
  ],[1,9,22,29,38],[1,2,3,4,6,7,9,11,13,14,16,17,20,22,24,25,27,28,29,30,32,34,35,36,37,38,39,40],9);
});

test("Power grouping, overtaking and pack remainders agree with exact units",()=>{
  const pair=sumPower9([1,2,1,3,3]);
  assert.equal(pair.group,"125/216");
  assert.equal(pair.split,"35/216");
  for(let t=0;t<=40;t++)assert.equal(roverGap9([240,85,55,t]).gap,30*Math.abs(8-t));
  for(let n=1;n<=24;n++)for(let p=1;p<=300;p++){
    const {left,count,inspected}=parcel9([n,135,p,24]);
    assert.equal(left+count*p,135*n);
    assert.equal(inspected,135*n);
    assert.ok(left>=0&&left<p);
  }
});
