import test from "node:test";
import assert from "node:assert/strict";
import {lens9Deck as deck} from "../src/lib/public-s9-approximate-solutions-deck";
import {checkLesson} from "./public-lesson-checks";
import {lensRead9} from "../src/lib/public-s9-approximate-solutions-tools";

test("measure scale and vertical errors at a proposed intersection",()=>{
  checkLesson(deck,[
    "1.7,4.3","1.8,3.4",0.1,"-0.4,-0.7","-0.43,-0.71",
    "1.3,0.7",0.2,"0.57,-1.86",[0,-0.01],"-0.56,5.22",[0.2,0.02],
    "-0.3,3.7",0.1,"Check both equalities exactly"
  ],[1,6,12],[1,2,3,4,5,6,7,8,9,10,11,12,13,14],1);
});

test("the marker can move away from the crossing and distinguish parallel cases",()=>{
  assert.equal(lensRead9([3,-2,-2,7,1,0,1,1]).report,"Point (1.8, 3.5) · vertical errors 0.1 and 0.1");
  assert.match(lensRead9([2,1,2,4,0,0,0,0]).report,/parallel/);
  assert.match(lensRead9([2,1,2,1,0,0,0,0]).report,/Coincident/);
});
