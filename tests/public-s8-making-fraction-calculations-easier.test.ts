import test from "node:test";
import assert from "node:assert/strict";
import {fractionStrategies8Deck as deck} from "../src/lib/public-s8-making-fraction-calculations-easier-deck";
import {checkLesson} from "./public-lesson-checks";
import {groupedProducts,bracketValues,brickTerms} from "../src/lib/public-s8-making-fraction-calculations-easier-tools";

test("Stage 8 fraction strategies from collecting coefficients to moving brackets",()=>{
  checkLesson(deck,[
    1,17,"7/4",18,"Multiply three fifths by four",
    "1,6/5","2,7/3","1,5/8","3/2,17/10",[1,2],"1,4/5",[1,1.45],"5/7,2/7",[1,2],[1,1.35],
    [3,9],"2,27/2","6,10/3","3,3/10","1/12,3/2","3/5,-9/10",
    [1,31],[1,19],"1,17/6",[2,26],"1/2,9",[1,23],"3/2,42","2,14/11","13/18,377/18","-5/4,-20","4/3,15","19/24,19/2",
    [6,3],"9/14","7/10,3/10","7/12,25",[36,12],[60,15],"10,1/3",[3,18],"40/3,1/3",[12,18],
    20,[8,10],"8,32/3",[16,8],"27/2,9","Expression A",11,
    "3/2,4","1/3",[5,6],
    "12/7,2","1,5/2","11/3,6","2/3,10/27","11/20,1/4","36/25,2/5","Card D",8,6,"5/2","2/7","Multiply the sum by n",
    26,"5/6",8
  ],[1,6,16,22,34,44,51,54,66],[1,3,4,5,6,8,10,12,15,16,18,20,21,22,24,27,30,33,34,36,38,41,43,44,46,49,51,53,54,57,60,63,65,66,67,68],7);
});

test("Grouping preserves a product, moving brackets can change a sum and n bricks require n minus one jumps",()=>{
  assert.deepEqual(groupedProducts([2,7,9,27,4]),{first:"3/2",second:"21/4",pair:"1",total:"27/4"});
  assert.deepEqual(bracketValues([3,5,8,3,0]),{inner:"1",term:"15/8",open:"9/4",closed:"3"});
  assert.deepEqual(bracketValues([3,5,8,3,1]),{inner:"1",term:"5/24",open:"7/12",closed:"1/3"});
  assert.deepEqual(brickTerms([6,-2,4,5]),["3/2","1","1/2","0","-1/2"]);
  assert.deepEqual(brickTerms([-7,9,5,1]),["-7/5"]);
});
