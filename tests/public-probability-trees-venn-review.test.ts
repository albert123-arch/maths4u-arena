import test from "node:test";
import assert from "node:assert/strict";
import {treesReviewDeck as deck} from "../src/lib/public-probability-trees-venn-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {nested,threeDraws} from "../src/lib/public-probability-trees-venn-review-tools";

test("Chapter 24 review checks three draws, two-way probabilities and nested sets",()=>{
  checkLesson(deck,[
    "3/8,5/8",[64,15],"RB and BR have equal weights","55/64","225/512",
    "5/12","3/11",0.97,0.34,0.7,
    18,"1/2","7/10,175","9/25",
    "4/9","4,1/9","5/12",
    "5/9,4/9","4/15","8/15","2/3","7/15","1/30","4/25,2/15",
    "10/63","10/21","5/7",
    "2/15","19/30","4/19","5/11",
    [5,10],"1/2","11/16","3/10","7/29",
    "A is a proper subset of B","2/5,3/8",
    "20/49","10/21","1/11"
  ],[1,6,11,15,18,25,28,32,37,39],[1,3,5,6,7,9,11,12,13,15,16,17,18,20,22,24,25,27,28,30,31,32,34,36,37,38,39,40,41],13);
});

test("Every ordered triple of different items is included once",()=>{
  for(let r=2;r<=12;r++)for(let b=2;b<=12;b++){
    const {total,leaves}=threeDraws([r,b,1]);
    assert.equal(leaves.reduce((s,p)=>s+p.count,0),total);
    assert.equal(leaves[0].count,r*(r-1)*(r-2));
    assert.equal(leaves[7].count,b*(b-1)*(b-2));
    for(const i of [1,2,4])assert.equal(leaves[i].count,r*(r-1)*b);
  }
  assert.equal(nested([12,20,18,1,2]).probability,"3/8");
  assert.equal(nested([12,20,18,3,1]).probability,"1");
  assert.equal(nested([0,20,18,3,1]).probability,null);
});
