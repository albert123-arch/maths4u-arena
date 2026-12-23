import test from "node:test";
import assert from "node:assert/strict";
import {symmetryReviewDeck as deck} from "../src/lib/public-symmetry-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {moveCell,stampCheck} from "../src/lib/public-symmetry-review-tools";

test("19.R preserves the 49 review positions and adds three independent checks",()=>{
  checkLesson(deck,[
    [0,1],[2,0],[216,5],[1,6],
    [4,2],[4,4],
    [49,49],[9,9],[16,90],[13,44],
    [90,49],[35,90],
    [48,96],[37,74],[94,69],[47,43],[107,73],
    [2,1],[5,288],[4,4],"180°|360°","Rectangle with unequal adjacent sides|Rhombus with unequal diagonals",
    [27,63],[51,39],
    [56,112],[66,228],[72,108],[42,42],
    [20,15],[29,58],[5,16],
    [2,2],[1,1],[0,2],[0,1],[0,4],[2,2],
    [66,25],[33,57],[3,0],"Mirror from top left to bottom right|Turn 360°",[36,9],
    [78,102],[124,62],[118,62],[28,124],[56,28],"OA and OB are radii of equal length|PA and PB are equal tangents|Two distinct points equidistant from A and B determine the bisector",[3,225],
    [180,2],[5,72],[138,111]
  ],[1,5,7,11,13,18,23,25,29,32,38,43,50],[1,3,4,5,6,7,8,10,11,12,13,15,17,18,20,21,23,24,25,28,30,32,34,36,37,38,39,41,43,45,47,48,50,51,52],14);
});

test("every stamp transformation permutes the grid, including the four distinct reflections",()=>{
  const masks=["11111111","11000101","10000001","00000101","00000001","00001111","00110101","00010001"];
  const grid=Array.from({length:25},(_,i)=>i);
  for(let op=1;op<=8;op++){
    const image=grid.map(i=>moveCell(i,op));
    assert.deepEqual([...image].sort((a,b)=>a-b),grid);
    for(const i of grid){
      assert.equal(moveCell(image[i],op===5?7:op===7?5:op),i);
      if(op>4)assert.equal(Array.from({length:op-4}).reduce<number>(k=>moveCell(k,5),i),image[i]);
    }
    for(const [i,mask] of masks.entries()){
      const row=stampCheck([i+1,op]);
      assert.equal(row.match,mask[op-1]==="1");
      assert.equal(row.mirrors,mask.slice(0,4).split("1").length-1);
      assert.equal(row.order,mask.slice(4).split("1").length-1);
    }
  }
});
