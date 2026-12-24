import test from "node:test";
import assert from "node:assert/strict";
import {parallelAnglesDeck as deck} from "../src/lib/public-s8-parallel-lines-deck";
import {checkLesson} from "./public-lesson-checks";
import {railReading} from "../src/lib/public-s8-parallel-lines-tools";

test("Stage 8 identifies angles, tests parallel lines and justifies angle sums",()=>{
  checkLesson(deck,[
    [77,103],[71,109],[87,80],[168,84],[68,64],
    6,[108,72],58,
    121,"Corresponding","Alternate interior",107,119,"c",[58,58],[56,56],[127,53],4,
    [92,88],[114,66],[104,76],[108,72],[61,119],[69,69],[123,57],
    [7,56],[174,6],[7,64],[2,87],"Same-side interior angles are 71° and 109°",
    [74,68],"They are corresponding angles","Not enough information",[77,103],[21,64],[84,81],[62,62],[90,90],"Tilt only LM and keep U fixed",95,
    [76,63],[80,80],"A parallel through C puts three matching angles on a straight line",108,65,[118,62],[86,59],73,"A and C are equal",98,
    "Alternate interior",68,67
  ],[1,6,9,19,26,31,41,51],[1,3,5,6,7,9,10,12,15,17,19,21,23,25,26,28,30,32,34,39,41,43,46,49,51,52,53],10);
});

test("Rotations preserve every pair and only opposite angles are guaranteed equal after an independent tilt",()=>{
  for(let upper=45;upper<=135;upper+=3)for(let lower=45;lower<=135;lower+=2){
    for(let turn=0;turn<4;turn++)for(let pair=0;pair<4;pair++){
      const {first,second,parallel}=railReading([upper,lower,turn,pair]);
      assert.equal(first,pair===2?180-upper:upper);
      assert.equal(second,pair===3?upper:lower);
      assert.equal(parallel,upper===lower);
      assert.equal(pair===2?first+second===180:first===second,pair===3||parallel);
    }
  }
});
