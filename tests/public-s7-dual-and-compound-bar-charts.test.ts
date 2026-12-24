import test from "node:test";
import assert from "node:assert/strict";
import {pairedChartsDeck as deck} from "../src/lib/public-s7-dual-and-compound-bar-charts-deck";
import {checkLesson} from "./public-lesson-checks";
import {readBars,surveyBars} from "../src/lib/public-s7-dual-and-compound-bar-charts-tools";
import {assess} from "../src/lib/public-number-tools";

test("Stage 7 bar chart comparisons, totals, segment readings and evidence",()=>{
  checkLesson(deck,[
    "Two bars side by side per box",[12,8,20],[20,8],[28,38,66],[20,6],[12,12,2],[6,6,50],[3,5,6],"A won the most.|C lost twice as often as A.","The order in which the team won its matches",
    7,"Day B","Day C","Their sum is not a meaningful whole.","Class B","Class C",4,"Most pupils in C walk every school day.",[7,5,9,4],
    100,"120 mL",300,[4,7],[6,2,4],[11,11,22],[4,7,3],[7,12,5],[7,12,4],
    "Pupil C","The task bars all begin at zero.",[15,29,3],[5,4,6],"District B","Group B",9,"B and C have equal totals.|B sells eight more plain cakes than C.","If demand repeats, A and C would each need more than 15.",12,11,
    [6,26],[180,60],"Compound bar chart"
  ],[1,11,20,29,40],[1,2,4,5,6,8,10,11,13,14,15,17,19,20,21,23,24,26,27,28,29,30,31,33,34,36,37,39,40,41,42],1);
});

test("ten data sets keep the same table and fit the scale when switched",()=>{
  for(const [index,t] of surveyBars.entries())for(const i of [1,2,3])for(const edit of [0,3,10]){
    const pair=readBars([index+1,0,i,edit]),stack=readBars([index+1,1,i,edit]);
    assert.deepEqual(pair.pairs,stack.pairs);
    assert.equal(stack.compound,index!==2);
    assert.equal(stack.second,t.pairs[i-1][1]+edit);
    for(const r of [pair,stack])for(const [a,b] of r.pairs){
      assert.ok((r.compound?a+b:Math.max(a,b))<=6*r.tick);
    }
  }
  assert.ok(assess(deck.fullLesson[27],["12","4","7"]).correct);
  assert.ok(!assess(deck.fullLesson[27],["12","4","4"]).correct);
});
