import test from "node:test";
import assert from "node:assert/strict";
import {sequenceSteps8Deck as deck} from "../src/lib/public-s8-generating-sequences-deck";
import {checkLesson} from "./public-lesson-checks";
import {stepValues,nextTerms,patternSize} from "../src/lib/public-s8-generating-sequences-tools";

test("Stage 8 readiness and generating sequences from constant and two-operation rules",()=>{
  checkLesson(deck,[
    [31,36],[14,6],[7,11],[-1,-11],[3,10],13,[17,19],[11,11],[4,3],[14,23],[20,9],
    [9,19],[-6,18],[3,10],[9,17],[15,21],
    [5,-1],"11/5,14/5",[27,45],"7/3,3","-1/4,-5/8","1/6,1","3/4,1/4","7/6,11/3","19/30,17/30","3/4,3/2","-5/6,1/2",
    [1.3,1.6],[0.43,0.55],[0.6,0.25],[-0.2,-0.6],[0.25,-0.7],"5/4,3/2",[9,4.5],[4,1],[6,0.2],[13,13],[0.55,1.25],[-8,-14],
    [6,26],[-4,-6],"3/5,11/5",[0.25,1.5],"-3/8,3/8",[5,19],[16,17],[1,0],[9,-0.7],"3,3/4",
    [24,52],[2,2],"15/2,23/4",[3,1],[-7,15],[7,3],"8,2/3",[15,18],"7,25/4",
    [5,7],6,[8,2],
    16,"6,-3/2",[5,13],27,20,5,0.6,3,3,
    "1/2,3/4",9,"4.3"
  ],[1,12,17,28,40,50,59,62,71],[1,4,6,9,11,12,15,16,17,18,21,24,27,28,31,33,35,38,40,43,46,48,49,50,52,53,55,58,59,60,61,62,64,67,69,71,72,73],4);
});

test("Fraction steps, fixed values, feedback and dot patterns use the correct initial position",()=>{
  assert.deepEqual(stepValues([-3,2,4,5]),["-3/4","-1/4","1/4","3/4","5/4"]);
  assert.deepEqual(nextTerms([18,1,2,2,4]),["18","11","15/2","23/4"]);
  assert.deepEqual(nextTerms([2,3,1,-4,4]),["2","2","2","2"]);
  assert.deepEqual(nextTerms([8,3,4,1,3]),["8","7","25/4"]);
  assert.deepEqual(nextTerms([3,-1,1,10,5]),["3","7","3","7","3"]);
  let sum=0;
  for(let n=1;n<=12;n++){
    sum+=n;
    assert.equal(patternSize(n,1),sum);
    assert.equal(patternSize(n,0),2*n+1);
  }
});
