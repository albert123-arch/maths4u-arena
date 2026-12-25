import test from "node:test";
import assert from "node:assert/strict";
import {chooseDisplay9Deck as deck} from "../src/lib/public-s9-choosing-a-representation-deck";
import {checkLesson} from "./public-lesson-checks";
import {club9,pollCompare9} from "../src/lib/public-s9-choosing-a-representation-tools";

test("Select a representation with an appropriate denominator and test a comparison",()=>{
  checkLesson(deck,[
    [22,20],[2,4],
    "Percentage bars with a common zero",216,
    5,"Scatter diagram",
    5,
    12,"19/35","There were 55 visits in total"
  ],[1,3,5,7,8],[1,2,3,4,5,6,7,8,9,10],4);
});

test("A move from neither to both increases both totals but preserves class size",()=>{
  for(let n=0;n<=8;n++){
    const b=club9(2,n);
    assert.equal(b.cells.reduce((x,y)=>x+y),40);
    assert.equal(b.art,20+n);
    assert.equal(b.science,14+n);
    const [left,right]=pollCompare9([n,1]);
    assert.equal(left.value,60);
    assert.equal(right.value>left.value,n>=5);
    assert.equal(Math.round(right.angle),(20+n)*9);
  }
});
