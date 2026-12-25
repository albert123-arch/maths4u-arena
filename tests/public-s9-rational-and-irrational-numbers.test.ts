import test from "node:test";
import assert from "node:assert/strict";
import {rationalTypes9Deck as deck} from "../src/lib/public-s9-rational-and-irrational-numbers-deck";
import {checkLesson} from "./public-lesson-checks";
import {cardGrid9,figureRoot9,radicalLaw9,signedRoot9} from "../src/lib/public-s9-rational-and-irrational-numbers-tools";

test("Exact rationality, exhaustive product pairs and arguments about radical operations",()=>{
  checkLesson(deck,[
    "Integer|Rational|Real","3/80","Integer|Rational|Real","Rational","Irrational",11,0.7,6,[6,6.1],
    "Irrational","Irrational","Rational","π|√27","Outside the real numbers","Rational","5/9","Rational",
    [4,2],10,"C|E",4,[4,6,12],5,"AD|BC",
    [7,8],28,"Rational",5,[8.3,8.4],20,"Irrational",12,"Area",
    "Always rational","Always irrational","Always irrational","Could be either","Could be either",7,"Irrational",3,50,
    "3/11",[10,5],"√63"
  ],[1,10,18,25,34,43],[1,5,8,9,10,12,14,16,18,19,22,24,25,28,30,32,34,35,37,38,39,42,43,44,45],12);
});

test("Integer tests survive screen rounding, equivalent roots and cancellation",()=>{
  assert.equal(signedRoot9([65,0]).display,"8");
  assert.equal(signedRoot9([65,0]).answer,"Irrational");
  assert.equal(signedRoot9([-4,3]).answer,"Outside the real numbers");
  assert.equal(signedRoot9([0,4]).answer,"Rational");
  assert.equal(cardGrid9([3,3]).pick,undefined);
  const g=cardGrid9([5,3]);
  assert.equal(g.pairs.length,10);
  assert.equal(g.pick?.x,8);
  assert.deepEqual(g.pairs.filter(p=>p.whole).map(p=>[p.i,p.j]),[[1,3],[1,5],[2,4],[3,5]]);
  const answers=["Rational","Irrational"];
  for(const [x,y,op,negate,k] of [[2,2,0,1,0],[2,2,0,0,1],[5,20,0,1,1],[9,16,0,1,0],[2,8,2,1,0],[6,3,2,0,1],[8,18,1,0,0],[2,5,1,0,1]]){
    assert.equal(radicalLaw9([x,y,op,negate]).exact,answers[k]);
  }
  assert.equal(figureRoot9([7,18,2]).answer,"Rational");
  assert.equal(figureRoot9([7,18,0]).answer,"Irrational");
  assert.equal(figureRoot9([7,18,1]).answer,"Irrational");
});
