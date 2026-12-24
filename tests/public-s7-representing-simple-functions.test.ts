import test from "node:test";
import assert from "node:assert/strict";
import {simpleFunctionsDeck as deck} from "../src/lib/public-s7-representing-simple-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {inspectMap,runStages,undoStages} from "../src/lib/public-s7-representing-simple-functions-tools";

test("Trace input arrows, undo operations and describe fixed and variable rewards",()=>{
  checkLesson(deck,[
    [9,2,12],[-24,7],"Input 2 has two outputs",[1,4],
    [-11,-8,4],[-6,15,1,22],[-3,-12],[4,-17,-20],[7,-4,-45],[24,27,3],[3,12,2],"x-4",
    "Add 9, then divide by 4",[-21,-7],[6,10],[15,3,-1],[7,11,22],[-2,-13,6],
    "7x","x+12","Each ticket earns four coins",[4,5,37],[84,18],
    [8,11,3],"A gives more",[4,20,18],"B always leads by six|Both increase by one per item",[32,23,9,21],
    [3,1],[28,7,2],"x+9"
  ],[1,5,13,19,24,29],[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],3);
});

test("Every allowed input needs one output while shared outputs are possible",()=>{
  assert.ok(inspectMap(2).startsWith("Function"));
  assert.ok(inspectMap(6).startsWith("Function"));
  assert.equal(inspectMap(3),"Input 2 has 2 outputs");
  assert.equal(inspectMap(4),"Input 3 has 0 outputs");
});
test("Reverse each intermediate operation and predict a unit change",()=>{
  for(let x=-30;x<=30;x++)for(let a=-12;a<=12;a++)for(let b=1;b<=10;b++)for(const c of [-20,-3,0,9,20]){
    const row=runStages([x,a,b,c]);
    assert.deepEqual(undoStages(row[3],a,b,c),[...row].reverse());
    assert.equal(runStages([x+1,a,b,c])[3]-row[3],b);
  }
});
