import test from "node:test";
import assert from "node:assert/strict";
import {treeOutcomesDeck as deck} from "../src/lib/public-using-tree-diagrams-to-show-outcomes-deck";
import {checkLesson} from "./public-lesson-checks";
import {choices,redBlue} from "../src/lib/public-using-tree-diagrams-to-show-outcomes-tools";

test("Build complete ordered outcomes and check the conditions for counting",()=>{
  checkLesson(deck,[
    "2,1/2","4,1/4","8,1/8",
    "12,1/4","1/6","5/18",
    "24,3/4","7/12",
    "1/8","3/10","1/5",
    "6/25,48",119,
    [3,6],[2,2],8,"A1, A3, B1, B3",
    "3/8,5/8","3/8",[4,64],15,
    "RR|RB|BR",[2,24],"3/8",
    [8,3],
    [9,3],"4/11",[16,4]
  ],[1,4,7,9,12,14,18,22,25,26],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27,28],9);
});

test("The leaves partition all labelled draws and the grid labels are unique",()=>{
  for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let n=1;n<=3;n++){
    const {leaves,den}=redBlue([a,b,n,1,0]);
    assert.equal(leaves.reduce((s,t)=>s+t.count,0),den);
    assert.equal(new Set(leaves.map(t=>t.word)).size,2**n);
  }
  assert.equal(redBlue([3,5,2,2,1]).selected.probability,"15/64");
  assert.equal(choices([3,3,5]).active,"B2");
  assert.equal(new Set(choices([3,2,7]).paths).size,6);
});
