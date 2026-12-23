import test from "node:test";
import assert from "node:assert/strict";
import {usingFormulaeDeck as deck} from "../src/lib/public-using-and-rearranging-formulae-deck";
import {checkLesson} from "./public-lesson-checks";
import {disc,gather} from "../src/lib/public-using-and-rearranging-formulae-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Reverse formula operations with signs, geometry, restrictions and unit checks",()=>{
  checkLesson(deck,[
    [9.5,19],"y+17","p/6-4","~h=\\frac{S-2ab}{2(a+b)}~",
    "(v-11)/7","(9-s)/4","3z+8",[-7,7],
    "y-8x","y/3-x","3m-a-b","(180-x-y)/2","5-p/2","5q/4","(6-v)/3",
    11.5,-3,11,4.5,-2.5,4.5,[1.75,105],6,18,19,
    "~h=3V/b^2~","~h=\\frac{3V}{\\pi r^2}~",12,[10,484],8,
    39,10.5,3,4.5,14,6,14,
    7,[-8,8],"~\\sqrt{A/\\pi}~","((y-6)/5)^2","(y-6)^2/5",
    [-5,5],[-4,4],[-6,6],[-3,11],[-8,-2],[-2,8],[-8,0],
    16,16,49,0,2.25,24,25,0,52,[2,10],
    [3,3],"(21-5b)/3",[10,3],[12,-1],0,[-7,6],
    25,27,[2,5],4.5,[4,9],
    550,210,750,185,[18,16],"~t=\\sqrt{d/2}~",
    15,"~r=\\sqrt{V/(\\pi h)}~",120,[12,144],"~0.09\\pi~",20,
    "(9-y)/6",11,[2,-2]
  ],[1,5,9,16,26,31,38,43,50,60,66,71,77,83],[1,4,7,8,12,15,19,22,26,29,31,35,38,42,46,49,54,57,60,64,68,70,72,75,79,82,83,84,85],20);
});

test("Disc units and the exceptional cases in repeated subjects",()=>{
  for(let i=1;i<=500;i++){
    const r=i/2;
    for(const area of [0,1]){
      const metric=disc([r,area,1]),cm=disc([r,area,0]);
      assert.ok(Math.abs(metric.coefficient*(area?10000:100)-cm.coefficient)<1e-9);
    }
  }
  assert.equal(gather([3,4,3,4]).answer,"Every real x");
  assert.equal(gather([3,4,3,5]).answer,"No solution");
  assert.equal(gather([7,5,3,17]).answer,"x = 3");
  assert.ok(assessExpression(deck.fullLesson[40],["(y-6)^2/25"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[41],["(y-6)^2/25"]).correct);
});
