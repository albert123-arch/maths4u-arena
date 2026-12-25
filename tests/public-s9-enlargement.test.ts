import test from "node:test";
import assert from "node:assert/strict";
import {enlargeFrom9Deck as deck} from "../src/lib/public-s9-enlargement-deck";
import {checkLesson} from "./public-lesson-checks";
import {rays9,recoverCentre9} from "../src/lib/public-s9-enlargement-tools";

test("Enlargement from a moving centre and reconstruction of a fixed target",()=>{
  checkLesson(deck,[
    3,[5,3],[0,0],2,[-1,1],"Intersect two different non-parallel joins of corresponding points",
    [1,5],[3,1],[-8,2],[-6,5],[4,24],
    3,[1,-1],[-2,5],[-4,1],"A distance equal to three times itself must be zero",[3,2],"Any centre works",
    [-11,6],[2,0,3],[1,-1]
  ],[1,7,12,19],[1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],2);
});

test("The five true targets have a unique centre and factor and the distorted one has none",()=>{
  for(const [i,solution] of [[-1,1,2],[1,-1,3],[1,-1,3],[-1,-1,2],[0,3,2],[]].entries()){
    const found:number[][]=[];
    for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let k=1;k<=4;k++){
      const r=recoverCentre9([i+1,x,y,k]);
      if(r.hits===r.start.length)found.push([x,y,k]);
    }
    assert.deepEqual(found,solution.length?[solution]:[]);
  }
  for(const k of [1,2,3,4]){
    const r=rays9([-2,3,-2,3,3,k]);
    assert.deepEqual(r.image[0],[-2,3]);
    r.image.forEach(([x,y],i)=>assert.deepEqual([(x+2)/k-2,(y-3)/k+3],r.start[i]));
  }
});
