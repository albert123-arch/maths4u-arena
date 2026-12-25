import test from "node:test";
import assert from "node:assert/strict";
import {patterns9Deck as deck} from "../src/lib/public-s9-non-linear-sequences-deck";
import {checkLesson} from "./public-lesson-checks";
import {diffTable9,patternBox9,frameTiles9} from "../src/lib/public-s9-non-linear-sequences-tools";

test("Stage 9 builds non-linear sequences with arrays and rotating cuboids",()=>{
  checkLesson(deck,[
    [3,5,7,9],2,"The changes are 5, 7, 9 and 11",0,29,"n^2-7",618,15,11,"2n","n^2+2n",9,
    9,[31,42],4,72,-2,-16,[12,18],216,2,[7,47],1296,1728,378,173,6,22,
    "Linear",-22,"Quadratic",131,"Neither linear nor quadratic",61,"Quadratic",72,13,269,-11,9,"n^2+2",9,2,"n^2+3n",
    29,11,"n^2+4",9,9,"2n+1","n^2+2n+1",17,40,"2n^2+2n","n²",
    6,"n^2-15",105
  ],[1,13,29,45,56],[1,3,4,6,9,11,16,17,19,22,24,28,29,31,34,40,43,44,45,49,51,53,54,55,56,57,58],4);
});

test("tile partitions, multi-layer counts and differences agree with general rules",()=>{
  for(let n=1;n<=6;n++){
    assert.equal(frameTiles9([n,1]).extra,2*n+1);
    assert.equal(frameTiles9([n,2]).extra,2*n);
    assert.equal(frameTiles9([n,3]).extra,4);
    for(const turn of [0,30,125,300]){
      const box=patternBox9([n,2,1,25,turn]);
      assert.equal(new Set(box.cells.map(c=>c.centre.join(","))).size,2*n*(n+1));
      assert.equal(box.cells.filter(c=>c.extra).length,2*n);
      assert.ok(box.cells.every((c,i)=>i===0||c.depth>=box.cells[i-1].depth));
    }
    for(let k=-2;k<=3;k++)assert.deepEqual(diffTable9([n,2,k,4,-3]).second,[2*k||0,2*k||0,2*k||0,2*k||0]);
  }
  assert.deepEqual(diffTable9([12,3,1,0,0]).second,[12,18,24,30]);
});
