import test from "node:test";
import assert from "node:assert/strict";
import {generatingSequencesTwoDeck as deck} from "../src/lib/public-s7-generating-sequences-two-deck";
import {checkLesson} from "./public-lesson-checks";
import {diamondBudget,panelCount} from "../src/lib/public-s7-generating-sequences-two-tools";

test("Generate spatial patterns from repeated and fixed parts",()=>{
  checkLesson(deck,[
    [4,7,10],[10,15,20,5],[6,19],[22,29,7],"Both add four counters|The centred design always has one extra counter",[5,8,17],[26,31,6],
    [4,7,10],"There are four shared sides, so use 16 sticks",[8,6,14],[10,8,34],[7,3,29],[21,31,10],[14,24,38],
    [4,13],[4,3,18],[4,5],"The totals agree at every stage",[5,22,27],
    [9,28,1],"25|31|40",[14,1,2],
    "6 × 30 + 1",[44,80,8],[100,103],[26,104,254],[50,295],[4,22],
    [8,89],[19,2],[14,11,91]
  ],[1,8,15,20,23,29],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],4);
});

test("Joining panels removes exactly one complete upright at each join",()=>{
  for(let w=1;w<=4;w++)for(let h=1;h<=4;h++)for(let n=1;n<=8;n++){
    const p=panelCount([n,w,h]);
    assert.equal(p.total,2*(w+h)*n-h*(n-1));
    assert.equal(panelCount([n+1,w,h]).total-p.total,p.step);
  }
});
test("Complete a diamond only when all three extra sticks fit",()=>{
  for(let n=4;n<=61;n++){
    const {made,left,needed,used}=diamondBudget([n]);
    assert.equal(used,4*made-(made-1));
    assert.equal(used+left,n);
    assert.ok(left>=0&&left<=2);
    assert.equal(diamondBudget([n+needed]).made,made+1);
    assert.equal(diamondBudget([n+needed-1]).made,made);
  }
});
