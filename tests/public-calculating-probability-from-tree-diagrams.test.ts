import test from "node:test";
import assert from "node:assert/strict";
import {treeProbabilityDeck as deck} from "../src/lib/public-calculating-probability-from-tree-diagrams-deck";
import {checkLesson} from "./public-lesson-checks";
import {pathAreas,repeatAreas} from "../src/lib/public-calculating-probability-from-tree-diagrams-tools";

test("Tree paths and area models",()=>{
  checkLesson(deck,[
    "1/4","1/2","1/8",
    "1/2","3/4","3/8",
    "4/25","12/25","16/25","13/25,12/25",
    "3/10","RB|BR","9/20,1/10",
    "11/20","17/20",
    "BB",0.44,[0.48,0.08],
    "1/2","17/40","3/40,3/8",
    "The mixed paths have unequal probabilities",[0.28,0.7],
    "15/64",0.62,"65/81"
  ],[1,4,7,11,14,16,19,22,24],[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],4);
});

test("Area selections leave a complete partition and identical bags give symmetric paths",()=>{
  assert.equal(pathAreas([3,1,2,3,6]).probability,"11/20");
  for(let r=1;r<=15;r++)for(let b=1;b<=15;b++){
    const a=repeatAreas([r,b,6]);
    assert.equal(a.leaves[1].count,a.leaves[2].count);
    assert.equal(a.count,2*r*b);
    assert.equal(a.count+repeatAreas([r,b,9]).count,(r+b)**2);
    assert.equal(pathAreas([r,b,2,7,15]).count,9*(r+b));
  }
});
