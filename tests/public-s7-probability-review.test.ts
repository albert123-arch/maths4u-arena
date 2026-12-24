import test from "node:test";
import assert from "node:assert/strict";
import {probabilityReviewDeck as deck} from "../src/lib/public-s7-probability-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {simulate} from "../src/lib/public-chance-tools";

test("Review chances, event overlap and observed frequencies across one run",()=>{
  checkLesson(deck,[
    "0|Four fifths|0.08|100%",[40,42,45],[0.35,0.8,0.45],"Both values occupy the same point|The scoring forecast could change with new evidence|The ticket chance follows from the counts",
    "2/9,2/9,5/9","1,1/3,2/3",[0.25,0.7,0],"10,19,9/50","Below 3 and above 3|Even and odd|A 6 and a prime",
    [6,14,150],[6,55,25],"25,5/16,9/25",[0.332,16,3.2],
    "75,70,5,23/32",
    [0.45,0.49,0.52],"1/5,4/5,0",[0.7,0.39,0.01]
  ],[1,5,10,14,15],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],8);
});

test("Each checkpoint extends the same spinner run",()=>{
  const {totals}=simulate([30,500,27]);
  for(const [n,wins] of [[20,11],[100,36],[500,166]]){
    assert.equal(totals[n-1],wins);
    assert.deepEqual(simulate([30,n,27]).totals,totals.slice(0,n));
  }
});
