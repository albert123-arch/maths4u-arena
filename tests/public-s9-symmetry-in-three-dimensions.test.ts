import test from "node:test";
import assert from "node:assert/strict";
import {mirrorPlanes9Deck as deck} from "../src/lib/public-s9-symmetry-in-three-dimensions-deck";
import {checkLesson} from "./public-lesson-checks";
import {blockMirror9,flipPoint9,towerCode9} from "../src/lib/public-s9-symmetry-in-three-dimensions-tools";
import {trialPlane} from "../src/lib/public-solid-symmetry-tools";

test("Find all mirror planes including sloping cuts in a staircase",()=>{
  checkLesson(deck,[
    "Every point reflects onto the solid and the whole solid matches",3,"No",4,5,6,9,
    3,4,4,"No","Infinitely many",1,
    4,18,4,1,2,
    18,1,2,0,4,[6,5],
    0,7,[10,1]
  ],[1,8,14,19,25],[1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,26,27],2);
});

test("Cube-centre reflection pairs are involutions for every tested orientation",()=>{
  for(const [code,planes] of [[1,[1,2,3,4,5]],[19683,[1,2,3,4,5,6,7,8,9]],[82,[1,2,4,5]],[2188,[1]],[6562,[5]],[15310,[]],[19306,[1,8]],[2191,[1,2]],[7301,[1,2,4,5]]] as const){
    for(let i=1;i<=9;i++){
      const p=blockMirror9([code,i]);
      assert.deepEqual(p.valid,planes);
      assert.equal(p.misses.length===0,p.valid.includes(i));
      assert.equal(towerCode9(p.heights),code);
      for(const q of p.cells)assert.deepEqual(flipPoint9(flipPoint9(q,i),i),q);
    }
  }
  for(const [i,count] of [3,5,9,4,6,7,4,5].entries()){
    assert.equal(Array.from({length:9},(_,k)=>trialPlane([i+1,k+1,0]).hit).filter(Boolean).length,count);
  }
  assert.ok(!trialPlane([10,1,0]).hit);
  assert.ok(!trialPlane([9,1,.1]).hit);
});
