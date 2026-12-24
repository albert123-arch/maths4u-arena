import test from "node:test";
import assert from "node:assert/strict";
import {usingStatisticsDeck as deck} from "../src/lib/public-s7-using-statistics-deck";
import {checkLesson} from "./public-lesson-checks";
import {diceTable,sampleReadings} from "../src/lib/public-s7-using-statistics-tools";

test("Stage 7 statistics contrasts central values, ranges and evidence from two dice",()=>{
  checkLesson(deck,[
    "Mode",[3,5,5],5,[6,6,6],"Median",[8,5,17],[3,6,5.5],[7,7,0],"There is no single most frequent time.",
    [30,6,5],[8,6,15],[5,6],[10,10,6],[6.8,7,7],"Team B",[40,18],"Mode","4, 5, 4, 6, 21 with 21 changed to 31",
    [20,2,6],12,46,[46,2.3],[10,11,2],[5,10,7.5],2,"The sum of the scores",3,[40,86,2.15],[12,24,2],[6,24,2.35],40,"The result needs checking because it exceeds every possible score.",
    [2,12,36],[5,6,1],7,"Record every total once, including repeats, for all 60 trials.",7,30,[5,25,7],9,"These samples can differ even when the dice are fair.",
    "Record goals in every comparable fixture for each team.",[2,2,4,2],"Wins and total matches played for each team","Its mean was two, but the next score need not be two.",
    [6,5],[10,2],"Median"
  ],[1,10,19,33,42,46],[1,2,4,6,7,9,10,11,15,16,18,19,22,23,24,26,28,30,33,34,37,39,41,42,43,44,45,46,47,48],5);
});

test("middle ranks, tied modes and all possible dice pairs",()=>{
  const r=sampleReadings([4,0]);
  assert.deepEqual(r.modes,[3,6]);
  assert.equal(r.median,5.5);
  assert.deepEqual(sampleReadings([9,0]).modes,[]);
  const all=diceTable([20,7]);
  assert.equal(all.total,140);
  assert.equal(all.hit[1],5);
  for(const [sum,count,pairs] of all.rows){
    let possible=0;
    for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===sum)possible++;
    assert.equal(pairs,possible);
    assert.equal(count,all.sample.filter(n=>n===sum).length);
  }
});
