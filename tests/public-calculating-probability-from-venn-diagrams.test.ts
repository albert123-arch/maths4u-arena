import test from "node:test";
import assert from "node:assert/strict";
import {vennProbabilityDeck as deck} from "../src/lib/public-calculating-probability-from-venn-diagrams-deck";
import {checkLesson} from "./public-lesson-checks";
import {vennSelection} from "../src/lib/public-calculating-probability-from-venn-diagrams-tools";

test("Reconstruct a survey and calculate probabilities for a selected pool",()=>{
  checkLesson(deck,[
    "24,3/8","1/4","11,11/24","5/6","3/8",
    [15,11,6],"B only|Outside A|In the union","1/5",
    "17/20","13/20","3/20","11/40,17/40",
    [51,10],"2/5","5/6",[11,8],"1/3",8,
    [18,32],"7/12","1/2","1/2",
    [16,15],"29/80","1/4","49/80",
    "2/5,13/25","19/25","6/25","9/25",
    "19/25","21/25",
    "4/13","3/5",
    9,"5/9","7/15"
  ],[1,6,9,13,19,23,27,31,33,35],[1,2,4,6,7,8,9,10,11,13,15,16,19,20,22,23,24,26,27,29,30,31,32,33,34,35,36,37],4);
});

test("Events and complements partition each non-empty pool, including zero-sized regions",()=>{
  for(let mask=0;mask<16;mask++)for(let pool=0;pool<6;pool++){
    const fromTotals=vennSelection("vpSurvey",[50,20,26,8,mask,pool]);
    const fromRegions=vennSelection("vpPick",[12,8,18,12,mask,pool]);
    assert.deepEqual(fromTotals,fromRegions);
    assert.equal(fromTotals.n,[50,20,26,38,30,24][pool]);
    assert.equal(fromTotals.k+vennSelection("vpPick",[12,8,18,12,15-mask,pool]).k,fromTotals.n);
  }
  assert.equal(vennSelection("vpPick",[2,0,0,1,3,2]).probability,null);
  assert.equal(vennSelection("vpSurvey",[30,21,17,7,2,0]).valid,false);
  assert.equal(vennSelection("vpSurvey",[30,21,17,8,2,0]).probability,"4/15");
});
