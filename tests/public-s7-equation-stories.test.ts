import test from "node:test";
import assert from "node:assert/strict";
import {equationStoriesDeck as deck} from "../src/lib/public-s7-equation-stories-deck";
import {checkLesson} from "./public-lesson-checks";
import {activities} from "../src/lib/public-activities";
import {rowLength,equalTriangle,nineEquations,equationStoriesLabs} from "../src/lib/public-s7-equation-stories-tools";

test("Stage 7 · build equations, undo and check in context",()=>{
  checkLesson(deck,[
    12,[17,17],[11,13],[-3,-3],3,[19,7],
    15,19,-7,3,-15,-8,
    9,7,-7,0,-6,6.5,
    18,24,-15,13,7,-8,13,
    23,6,-5,"2x + 3 = 25","Reduce x by 2 then quadruple","Subtract triple x from 30",
    [26,13],8,7,8,6,
    -6,1,8,-4,2.5,4,
    "3x+7","5x+6",11,"The fixed block was counted four times",
    12,[10,2],3,
    "3x+4","50-4x","6x+11","5x-6",14,7,-7,9,"It is impossible with these totals",
    6,6,
    6,[-4,21],12
  ],[1,7,13,19,26,32,37,43,47,50,59,61],[1,4,6,7,9,13,17,19,24,26,28,29,32,33,36,37,40,42,43,45,46,47,48,49,50,53,55,59,60,61,62,63],6);
});

test("One centimetre on every block changes the gap by the block count",()=>{
  for(let i=1;i<=8;i++)for(let x=1;x<30;x++){
    const before=rowLength([i,7,90,x]),after=rowLength([i,7,90,x+1]);
    assert.equal(before.gap-after.gap,i);
    assert.ok(after.total*after.unit<=310.001);
  }
});
test("A correct perimeter can still be impossible",()=>{
  for(let base=1;base<=24;base++)for(let side=1;side<=24;side++){
    const {half,height,valid,required,perimeter}=equalTriangle([base,side,32]);
    assert.equal(valid,base<side+side);
    assert.equal(required===side,perimeter===32);
    if(valid)assert.ok(Math.abs(Math.hypot(half,height)/half-2*side/base)<1e-8);
  }
  assert.ok(!equalTriangle([16,8,32]).valid);
});
test("Card pairs count repeated solutions and preserve exact fractions",()=>{
  assert.equal(activities.s7EquationPairs,equationStoriesLabs.s7EquationPairs);
  assert.equal(activities.s7Pairs.fields[0][0],"Number A");
  for(let goal=8;goal<=36;goal++){
    const rows=nineEquations(goal);
    assert.equal(new Set(rows.map(r=>r.rule)).size,9);
    for(const {a,b,answer,whole} of rows){
      const [p,q=1]=answer.split("/").map(Number);
      assert.equal(a*p+b*q,goal*q);
      assert.equal(whole,Number.isInteger(p/q));
    }
  }
  assert.deepEqual(nineEquations(19).filter(r=>r.whole).map(r=>r.answer),["9","6","6","5","4","3"]);
});
