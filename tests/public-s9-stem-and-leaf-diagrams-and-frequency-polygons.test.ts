import test from "node:test";
import assert from "node:assert/strict";
import {stemsPolygons9Deck as deck} from "../src/lib/public-s9-stem-and-leaf-diagrams-and-frequency-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {pairedLeaves9,pairedSamples9,plotPairs9} from "../src/lib/public-s9-stem-and-leaf-diagrams-and-frequency-polygons-tools";

test("Preserve repeated values in split stems and use midpoints in each distribution",()=>{
  checkLesson(deck,[
    21,"8 8 5 2",22,19.5,3,
    5,[25,8],"Join consecutive midpoints with straight segments",[25,35],8,
    [46,46],9,3,"Right",[50,9],
    4,2,[35,35],7,"The samples have equal medians and L has a smaller range",
    17,[54,5],"None are guaranteed"
  ],[1,6,11,16,21],[1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21,22,23],2);
});

test("Leaves reconstruct all observations and class points lie halfway between boundaries",()=>{
  for(let a=1;a<=4;a++)for(const split of [0,1]){
    const {rows,stats,n}=pairedLeaves9([a,split,9]);
    for(const side of [0,1]){
      const restored=rows.flatMap(r=>(side?r.right:[...r.left].reverse()).map(n=>r.stem*10+n));
      assert.deepEqual(restored,pairedSamples9[a-1][side]);
      assert.equal(stats[side].item,restored[n-1]);
    }
    if(split)for(const [i,r] of rows.entries())assert.ok([...r.left,...r.right].every(v=>Math.floor(v/5)===i%2));
  }
  for(const set of [1,2])for(let i=1;i<=5;i++){
    const r=plotPairs9([set,i]);
    assert.equal(r.x,set===1?10*i-5:38+4*i);
    assert.equal(r.first.reduce((a,b)=>a+b),r.second.reduce((a,b)=>a+b));
  }
});
