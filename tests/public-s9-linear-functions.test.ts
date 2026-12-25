import test from "node:test";
import assert from "node:assert/strict";
import {pairs9Deck as deck} from "../src/lib/public-s9-linear-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {exactPairs9} from "../src/lib/public-s9-linear-functions-tools";

test("Stage 9 links linear functions with exact allocations",()=>{
  checkLesson(deck,[
    16,21,19,"14-2x",2,"5x + 2y = 24","(2, 7)","4x + 2y = 46",7,11,
    "2x + 3y = 30","y = 10 − 2x/3","(6, 4)",6,"y = (51 − 3x)/4",6,7.5,9,
    "8x + 12y = 120","10 − 2x/3",6,6,12,"3x + 5y = 90",18,9,"39 dollars, impossible",3,3,[1,8],
    "13-2x",30,2
  ],[1,11,19,31],[1,2,4,5,7,8,9,10,11,12,13,14,16,17,18,19,21,22,23,24,26,28,29,30,31,32,33],3);
});

test("non-negative feasible pairs agree with a direct count, including empty sets",()=>{
  for(const [a,b,c] of [[4,10,84],[3,5,90],[8,12,120],[8,6,3],[3,4,51]]){
    const found:number[]=[];
    for(let x=0;x<=c;x++)for(let y=0;y<=c;y++)if(a*x+b*y===c)found.push(x);
    const r=exactPairs9([0,a,b,c]);
    assert.deepEqual(r.list,found);
    for(const x of found)assert.equal(a*x+b*r.y(x),c);
  }
  assert.equal(exactPairs9([15,8,12,120]).index,0);
  assert.equal(exactPairs9([7,3,4,51]).index,9);
  assert.equal(exactPairs9([17,3,5,90]).valid,false);
});
